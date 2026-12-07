const { defineConfig } = require("cypress");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");

const siteDirectory = path.join(__dirname, "site");
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
};

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://127.0.0.1:4173",
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,
    viewportWidth: 1280,
    viewportHeight: 720,
    video: false,
    async setupNodeEvents(on, config) {
      const siteServer = http.createServer((request, response) => {
        if (request.method !== "GET" && request.method !== "HEAD") {
          response.writeHead(405, { Allow: "GET, HEAD" });
          response.end();
          return;
        }

        const pathname = new URL(request.url, "http://localhost").pathname;
        const filePath = path.resolve(
          siteDirectory,
          `.${pathname === "/" ? "/index.html" : pathname}`,
        );
        const relativePath = path.relative(siteDirectory, filePath);

        if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
          response.writeHead(403);
          response.end("Forbidden");
          return;
        }

        fs.readFile(filePath, (error, content) => {
          if (error) {
            response.writeHead(error.code === "ENOENT" ? 404 : 500);
            response.end(error.code === "ENOENT" ? "Not found" : "Unable to read site file");
            return;
          }

          response.writeHead(200, {
            "Cache-Control": "no-store",
            "Content-Type": contentTypes[path.extname(filePath)] || "application/octet-stream",
          });
          response.end(request.method === "HEAD" ? undefined : content);
        });
      });

      const startSiteServer = () => {
        if (siteServer.listening) {
          return Promise.resolve();
        }

        return new Promise((resolve, reject) => {
          const handleError = (error) => {
            siteServer.off("listening", handleListening);
            reject(error);
          };
          const handleListening = () => {
            siteServer.off("error", handleError);
            resolve();
          };

          siteServer.once("error", handleError);
          siteServer.once("listening", handleListening);
          siteServer.listen(4173, "127.0.0.1");
        });
      };

      const stopSiteServer = () =>
        new Promise((resolve, reject) => {
          if (!siteServer.listening) {
            resolve();
            return;
          }

          siteServer.close((error) => {
            if (error) {
              reject(error);
              return;
            }

            resolve();
          });
        });

      await startSiteServer();
      on("before:run", startSiteServer);
      on("after:run", stopSiteServer);

      return config;
    },
  },
});
