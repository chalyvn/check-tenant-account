import fs from "fs";

const iniPath = "configs/profile.ini";

const content = fs.readFileSync(iniPath, "utf8");

const hasDefault = content.includes("[default]");

let defaultSection = {};

if (hasDefault) {
  const lines = content.trim().split("\n");
  let inDefaultSection = false;

  lines.forEach((line) => {
    line = line.trim();
    if (!line || line.startsWith(";")) return;

    if (line === "[default]") {
      inDefaultSection = true;
      return;
    }

    // Stop if we hit another section
    if (inDefaultSection && line.startsWith("[") && line.endsWith("]")) {
      inDefaultSection = false;
      return;
    }

    // Extract key-value pairs from [default] section
    if (inDefaultSection && line.includes("=")) {
      const [key, value] = line.split("=").map((s) => s.trim());
      defaultSection[key] = value;
    }
  });

  console.log("Default Section Object:", defaultSection);
} else {
  console.log("[default] section not found");
}

const tenantProduct = "tenant2-staging";

if (defaultSection.profile_id !== tenantProduct) {
  //run message in terminal
  console.log(
    `\x1b[31mPLEASE SWITCH TO THE CORRECT PROFILE: ${tenantProduct}\x1b[0m`
  );
} else {
  console.log("You are on the correct profile.");
}

// TODO: To run this script, use the command: node test.js
