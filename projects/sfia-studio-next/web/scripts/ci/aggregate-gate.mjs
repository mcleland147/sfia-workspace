const scope = (process.env.CI_SCOPE || "").trim();
const detect = (process.env.CI_DETECT || "").trim();
const technical = (process.env.CI_TECHNICAL || "").trim();
const integrity = (process.env.CI_INTEGRITY || "").trim();
const browser = (process.env.CI_BROWSER || "").trim();

console.log(`scope=${scope} detect=${detect} technical=${technical} integrity=${integrity} browser=${browser}`);
if (detect !== "success" || !scope) {
  console.error("detection failed or scope unknown");
  process.exit(1);
}
if (scope === "documentary" || scope === "none") {
  for (const result of [technical, integrity, browser]) {
    if (result !== "skipped") {
      console.error("heavy control ran outside the product scope");
      process.exit(1);
    }
  }
  console.log("NOT APPLICABLE — product controls were not required for this change");
  process.exit(0);
}
if (scope !== "product") {
  console.error("unknown scope");
  process.exit(1);
}
for (const result of [technical, integrity, browser]) {
  if (result !== "success") {
    console.error(`required control is ${result || "missing"}`);
    process.exit(1);
  }
}
console.log("PRODUCT INTEGRITY CONTROLS PASSED");
