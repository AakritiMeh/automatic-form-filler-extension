// // ----------- FIXED VALUE SETTER -----------
// function setValue(element, value) {
//   if (!value) return;

//   const tag = element.tagName.toLowerCase();

//   let setter;

//   if (tag === "input") {
//     setter = Object.getOwnPropertyDescriptor(
//       window.HTMLInputElement.prototype,
//       "value",
//     ).set;
//   } else if (tag === "textarea") {
//     setter = Object.getOwnPropertyDescriptor(
//       window.HTMLTextAreaElement.prototype,
//       "value",
//     ).set;
//   }

//   if (setter) {
//     setter.call(element, value);
//   } else {
//     element.value = value;
//   }

//   element.dispatchEvent(new Event("input", { bubbles: true }));
//   element.dispatchEvent(new Event("change", { bubbles: true }));
// }

// // ----------- LABEL DETECTION (STRONGER) -----------
// function getLabel(field) {
//   return (
//     field.getAttribute("aria-label") ||
//     field.getAttribute("aria-labelledby") ||
//     field.placeholder ||
//     field.name ||
//     field.id ||
//     field.closest("div")?.innerText ||
//     ""
//   ).toLowerCase();
// }

// // ----------- ADDRESS HELPER -----------
// function getFullAddress(addr) {
//   if (!addr) return "";
//   return `${addr.line1 || ""} ${addr.line2 || ""} ${addr.city || ""} ${addr.state || ""} ${addr.pincode || ""}`;
// }

// // ----------- MAIN FILL FUNCTION -----------
// function fillForm(profile) {
//   const fields = document.querySelectorAll(
//     "input, textarea, div[role='textbox']",
//   );

//   if (!fields.length) {
//     alert("No fields detected on this page.");
//     return;
//   }

//   fields.forEach((field) => {
//     const label = getLabel(field);

//     let value = null;

//     // -------- BASIC --------
//     if (label.includes("name")) value = profile.name;
//     else if (label.includes("email")) value = profile.email;
//     else if (label.includes("phone")) value = profile.phone;
//     // -------- SOCIAL --------
//     else if (label.includes("linkedin")) value = profile.social?.linkedin;
//     else if (label.includes("twitter")) value = profile.social?.twitter;
//     // -------- ADDRESS --------
//     else if (label.includes("address")) {
//       const useCurrent = confirm("Fill CURRENT address?\nCancel = Permanent");

//       const addr = useCurrent
//         ? profile.address?.current
//         : profile.address?.permanent;

//       value = getFullAddress(addr);
//     }

//     // -------- EDUCATION --------
//     else if (label.includes("university"))
//       value = profile.education?.university?.universityName;
//     else if (label.includes("college"))
//       value = profile.education?.university?.collegeName;
//     else if (label.includes("school")) value = profile.education?.tenth?.school;
//     // -------- EXPERIENCE --------
//     else if (label.includes("company"))
//       value = profile.experience?.[0]?.company;
//     else if (label.includes("role") || label.includes("position"))
//       value = profile.experience?.[0]?.role;

//     // -------- APPLY VALUE --------
//     if (value && field instanceof HTMLElement) {
//       setValue(field, value);
//     }
//   });

//   alert("Form filled. Please verify.");
// }

// // ----------- LISTENER -----------
// chrome.runtime.onMessage.addListener((msg) => {
//   if (msg.action === "FILL_FORM") {
//     fillForm(msg.profile);
//   }
// });

/* global chrome */

// ----------- SAFE VALUE SETTER (WORKS WITH GOOGLE FORMS) -----------
// function setNativeValue(element, value) {
//   if (!value) return;

//   const tag = element.tagName.toLowerCase();

//   let setter;

//   if (tag === "input") {
//     setter = Object.getOwnPropertyDescriptor(
//       HTMLInputElement.prototype,
//       "value",
//     ).set;
//   } else if (tag === "textarea") {
//     setter = Object.getOwnPropertyDescriptor(
//       HTMLTextAreaElement.prototype,
//       "value",
//     ).set;
//   }

//   if (setter) setter.call(element, value);
//   else element.value = value;

//   element.dispatchEvent(new Event("input", { bubbles: true }));
//   element.dispatchEvent(new Event("change", { bubbles: true }));
// }

// // ----------- ADDRESS FORMATTER -----------
// function getFullAddress(addr) {
//   if (!addr) return "";

//   return [addr.line1, addr.line2, addr.city, addr.state, addr.pincode]
//     .filter(Boolean)
//     .join(" ");
// }

// // ----------- FIELD MATCHING -----------
// function matchField(field) {
//   const label =
//     field.getAttribute("aria-label") ||
//     field.closest("div[role='listitem']")?.innerText ||
//     "";

//   const text = label.toLowerCase();

//   if (text.includes("email")) return "email";
//   if (text.includes("name")) return "name";
//   if (text.includes("phone")) return "phone";
//   if (text.includes("linkedin")) return "linkedin";
//   if (text.includes("twitter")) return "twitter";
//   if (
//     text.includes("address") ||
//     text.includes("location") ||
//     text.includes("residence") ||
//     text.includes("live") ||
//     text.includes("mailing") ||
//     text.includes("Address")
//   ) {
//     return "address";
//   }

//   if (text.includes("university")) return "university";
//   if (text.includes("college")) return "college";
//   if (text.includes("school")) return "school";

//   if (text.includes("company")) return "company";
//   if (text.includes("role") || text.includes("position")) return "role";

//   if (text.includes("achievement")) return "achievement";

//   return null;
// }

// // ----------- MAIN FILL FUNCTION -----------
// function fillForm(profile) {
//   const fields = document.querySelectorAll("input, textarea, [role='textbox']");

//   if (!fields.length) {
//     alert("No fields found.");
//     return;
//   }

//   fields.forEach((field) => {
//     const key = matchField(field);
//     let value = null;

//     switch (key) {
//       // -------- BASIC --------
//       case "name":
//         value = profile.name;
//         break;
//       case "email":
//         value = profile.email;
//         break;
//       case "phone":
//         value = profile.phone;
//         break;

//       // -------- SOCIAL --------
//       case "linkedin":
//         value = profile.social?.linkedin;
//         break;
//       case "twitter":
//         value = profile.social?.twitter;
//         break;

//       // -------- ADDRESS --------
//       case "address": {
//         const label =
//           field.getAttribute("aria-label") ||
//           field.closest("div[role='listitem']")?.innerText ||
//           "";

//         const text = label.toLowerCase();

//         let addr;

//         if (text.includes("permanent")) {
//           addr = profile.address?.permanent;
//         } else if (text.includes("current")) {
//           addr = profile.address?.current;
//         } else {
//           const useCurrent = confirm(
//             "Fill CURRENT address?\nCancel = Permanent",
//           );
//           addr = useCurrent
//             ? profile.address?.current
//             : profile.address?.permanent;
//         }

//         value = getFullAddress(addr);
//         break;
//       }

//       // -------- EDUCATION --------
//       case "university":
//         value = profile.education?.university?.universityName;
//         break;

//       case "college":
//         value = profile.education?.university?.collegeName;
//         break;

//       case "school":
//         value =
//           profile.education?.twelfth?.school ||
//           profile.education?.tenth?.school;
//         break;

//       // -------- EXPERIENCE --------
//       case "company":
//         value = profile.experience?.[0]?.company;
//         break;

//       case "role":
//         value = profile.experience?.[0]?.role;
//         break;

//       // -------- ACHIEVEMENTS --------
//       case "achievement":
//         value = profile.achievements?.[0]?.title;
//         break;

//       default:
//         break;
//     }

//     if (value) {
//       setNativeValue(field, value);
//     }
//   });

//   alert("Form filled. Please verify before submitting.");
// }

// // ----------- LISTENER -----------
// chrome.runtime.onMessage.addListener((msg) => {
//   if (msg.action === "FILL_FORM") {
//     fillForm(msg.profile);
//   }
// });

/* global chrome */

// ============================================================
//  SMART FORM FILLER — content.js
//  Supports: Google Forms, LinkedIn, Naukri, Workday, Greenhouse,
//            Lever, Taleo, and generic HTML forms
// ============================================================

// -------- NATIVE VALUE SETTER (React / Angular / Vue safe) --------
/* global chrome */

// ============================================================
//  SMART FORM FILLER — content.js
//  Supports: Google Forms, LinkedIn, Naukri, Workday, Greenhouse,
//            Lever, Taleo, and generic HTML forms
// ============================================================

// -------- NATIVE VALUE SETTER (React / Angular / Vue safe) --------
function setNativeValue(el, value) {
  if (!value || !el) return;

  const tag = el.tagName.toLowerCase();
  const proto =
    tag === "textarea"
      ? window.HTMLTextAreaElement.prototype
      : window.HTMLInputElement.prototype;

  const descriptor = Object.getOwnPropertyDescriptor(proto, "value");
  if (descriptor && descriptor.set) {
    descriptor.set.call(el, value);
  } else {
    el.value = value;
  }

  // Fire all common event types — React, Angular, and plain DOM all need at least one of these
  ["input", "change", "blur", "keyup"].forEach((type) => {
    el.dispatchEvent(new Event(type, { bubbles: true }));
  });

  // React 16+ synthetic event trigger
  try {
    const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value",
    );
    if (nativeInputValueSetter && nativeInputValueSetter.set) {
      nativeInputValueSetter.set.call(el, value);
      el.dispatchEvent(new Event("input", { bubbles: true }));
    }
  } catch (_) {}
}

// -------- RICH LABEL EXTRACTION --------
// Checks every common attribute and DOM relationship sites use
function getFieldLabel(el) {
  const parts = [];

  // Direct attributes
  const attrs = [
    "aria-label",
    "aria-labelledby",
    "placeholder",
    "name",
    "id",
    "data-automation-id", // Workday
    "data-field-name", // Lever / Greenhouse
    "data-qa", // Naukri
    "data-testid",
  ];
  for (const attr of attrs) {
    const val = el.getAttribute(attr);
    if (val) parts.push(val);
  }

  // aria-labelledby resolution
  const labelledby = el.getAttribute("aria-labelledby");
  if (labelledby) {
    labelledby.split(/\s+/).forEach((id) => {
      const ref = document.getElementById(id);
      if (ref) parts.push(ref.innerText || ref.textContent || "");
    });
  }

  // <label for="id"> association
  if (el.id) {
    const label = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
    if (label) parts.push(label.innerText || label.textContent || "");
  }

  // Closest wrapping <label>
  const wrappingLabel = el.closest("label");
  if (wrappingLabel) parts.push(wrappingLabel.innerText || "");

  // Parent container text (for Google Forms, Workday, Naukri)
  // Walk up a few levels and grab meaningful text
  let parent = el.parentElement;
  for (let i = 0; i < 5 && parent; i++) {
    const role = parent.getAttribute("role");
    if (["listitem", "group", "form", "region", "main"].includes(role)) {
      parts.push(parent.innerText || "");
      break;
    }
    // Common class patterns from job portals
    const cls = (parent.className || "").toLowerCase();
    if (
      cls.includes("field") ||
      cls.includes("label") ||
      cls.includes("form") ||
      cls.includes("input") ||
      cls.includes("question") ||
      cls.includes("section")
    ) {
      parts.push(parent.innerText || "");
      break;
    }
    parent = parent.parentElement;
  }

  // Previous sibling text (common pattern on Naukri, LinkedIn)
  const prev = el.previousElementSibling;
  if (prev && prev.tagName !== "INPUT" && prev.tagName !== "TEXTAREA") {
    parts.push(prev.innerText || prev.textContent || "");
  }

  return parts.join(" ").toLowerCase().replace(/\s+/g, " ").trim();
}

// -------- FIELD CLASSIFIER --------
function classifyField(el) {
  const label = getFieldLabel(el);

  const contains = (...terms) => terms.some((t) => label.includes(t));

  // Order matters — more specific checks first
  if (contains("date of birth", "dob", "birth date", "born on")) return "dob";
  if (contains("pincode", "zip", "postal code")) return "pincode";
  if (contains("permanent address", "home address", "native address"))
    return "address_permanent";
  if (
    contains(
      "current address",
      "present address",
      "mailing address",
      "correspondence",
    )
  )
    return "address_current";
  if (
    contains("address", "location", "residence", "city", "locality", "street")
  )
    return "address_generic";
  if (contains("city")) return "city";
  if (contains("state", "province")) return "state";
  if (contains("email", "e-mail")) return "email";
  if (contains("phone", "mobile", "contact number", "cell")) return "phone";
  if (contains("full name", "candidate name") || label === "name")
    return "name";
  if (contains("first name")) return "first_name";
  if (contains("last name", "surname", "family name")) return "last_name";
  if (contains("middle name")) return "middle_name";

  // Social
  if (contains("linkedin")) return "linkedin";
  if (contains("twitter", "x.com", "@handle")) return "twitter";
  if (contains("github")) return "github";
  if (contains("portfolio", "personal website", "website url"))
    return "portfolio";
  if (contains("medium", "substack", "blog")) return "medium";
  if (
    contains(
      "leetcode",
      "codeforces",
      "codechef",
      "hackerrank",
      "coding profile",
      "competitive",
    )
  )
    return "coding";

  // Education
  if (contains("tenth", "10th", "ssc", "secondary school", "matric"))
    return "edu_tenth";
  if (
    contains(
      "twelfth",
      "12th",
      "hsc",
      "senior secondary",
      "intermediate",
      "diploma",
    )
  )
    return "edu_twelfth";
  if (contains("university", "college", "institute", "institution"))
    return "edu_university";
  if (contains("school")) return "edu_school";
  if (contains("board")) return "edu_board";
  if (contains("cgpa", "gpa", "grade point")) return "edu_cgpa";
  if (contains("percentage", "marks obtained", "aggregate"))
    return "edu_percentage";
  if (
    contains("course", "stream", "major", "branch", "degree", "specialization")
  )
    return "edu_course";
  if (contains("passing year", "year of passing", "graduation year"))
    return "edu_year";

  // Experience
  if (contains("company", "employer", "organization", "organisation"))
    return "exp_company";
  if (contains("designation", "job title", "position", "role"))
    return "exp_role";
  if (contains("years of experience", "total experience", "work experience"))
    return "exp_years";
  if (contains("start date", "joining date", "from date")) return "exp_from";
  if (contains("end date", "to date", "till date")) return "exp_to";
  if (
    contains(
      "responsibilities",
      "job description",
      "work description",
      "describe your role",
    )
  )
    return "exp_description";
  if (contains("notice period")) return "notice_period";
  if (contains("current salary", "ctc", "current package"))
    return "current_salary";
  if (contains("expected salary", "expected ctc")) return "expected_salary";

  // Achievements
  if (contains("achievement", "accomplishment")) return "achievement";
  if (contains("certification", "certificate")) return "certification";
  if (contains("patent")) return "patent";

  return null;
}

// -------- ADDRESS FORMATTER --------
function formatAddress(addr) {
  if (!addr) return "";
  return [addr.line1, addr.line2, addr.city, addr.state, addr.pincode]
    .filter(Boolean)
    .join(", ");
}

// -------- BUILD DISPLAY VALUE --------
function resolveValue(key, profile, selectedItems) {
  const sel = selectedItems || {};

  switch (key) {
    case "name":
      return profile.name;
    case "first_name":
      return profile.name ? profile.name.split(" ")[0] : "";
    case "last_name":
      return profile.name ? profile.name.split(" ").slice(1).join(" ") : "";
    case "middle_name":
      return "";
    case "email":
      return profile.email;
    case "phone":
      return profile.phone;
    case "dob":
      return profile.dob;

    case "address_current":
      return formatAddress(profile.address?.current);
    case "address_permanent":
      return formatAddress(profile.address?.permanent);
    case "address_generic":
      return formatAddress(
        profile.address?.current || profile.address?.permanent,
      );
    case "city":
      return profile.address?.current?.city || profile.address?.permanent?.city;
    case "state":
      return (
        profile.address?.current?.state || profile.address?.permanent?.state
      );
    case "pincode":
      return (
        profile.address?.current?.pincode || profile.address?.permanent?.pincode
      );

    case "linkedin":
      return profile.social?.linkedin;
    case "twitter":
      return profile.social?.twitter;
    case "github":
      return profile.social?.github;
    case "portfolio":
      return profile.social?.portfolio;
    case "medium":
      return profile.social?.medium;
    case "coding":
      return profile.codingProfiles?.[0] || "";

    case "edu_tenth":
      return profile.education?.tenth?.school;
    case "edu_twelfth":
      return profile.education?.twelfth?.school;
    case "edu_university":
      return profile.education?.university?.collegeName;
    case "edu_school":
      return (
        profile.education?.tenth?.school || profile.education?.twelfth?.school
      );
    case "edu_board":
      return profile.education?.tenth?.board;
    case "edu_cgpa": {
      const u = profile.education?.university;
      if (!u) return "";
      return u.type === "cgpa" ? `${u.value}/${u.max}` : u.value;
    }
    case "edu_percentage": {
      const u = profile.education?.university;
      if (!u) return "";
      return u.type === "percentage" ? `${u.value}%` : `${u.value}/${u.max}`;
    }
    case "edu_course":
      return profile.education?.university?.course;
    case "edu_year":
      return profile.education?.university?.passingYear;

    case "exp_company": {
      const idx = sel.experienceIndex ?? 0;
      return profile.experience?.[idx]?.company;
    }
    case "exp_role": {
      const idx = sel.experienceIndex ?? 0;
      return profile.experience?.[idx]?.role;
    }
    case "exp_years":
      return profile.experience?.[0]?.yearsTotal || "";
    case "exp_from": {
      const idx = sel.experienceIndex ?? 0;
      return profile.experience?.[idx]?.from;
    }
    case "exp_to": {
      const idx = sel.experienceIndex ?? 0;
      return profile.experience?.[idx]?.to || "Present";
    }
    case "exp_description": {
      const idx = sel.experienceIndex ?? 0;
      return profile.experience?.[idx]?.description;
    }

    case "achievement": {
      const idx = sel.achievementIndex ?? 0;
      const a = profile.achievements?.[idx];
      return a ? `${a.title}${a.description ? " — " + a.description : ""}` : "";
    }
    case "certification": {
      const idx = sel.achievementIndex ?? 0;
      const a = profile.achievements?.filter((x) => x.type === "certification")[
        idx
      ];
      return a
        ? `${a.title} (Valid till: ${a.validTill === "NA" ? "No expiry" : a.validTill})`
        : "";
    }
    case "patent": {
      const idx = sel.achievementIndex ?? 0;
      const a = profile.achievements?.filter((x) => x.type === "patent")[idx];
      return a ? `${a.title} (Patent No: ${a.patentId})` : "";
    }

    default:
      return null;
  }
}

// -------- INTERACTIVE SELECTOR OVERLAY --------
function showSelectionUI(profile, fields, onSubmit) {
  // Determine what needs user selection
  const needsExperience = fields.some((f) =>
    [
      "exp_company",
      "exp_role",
      "exp_from",
      "exp_to",
      "exp_description",
    ].includes(f.key),
  );
  const needsAchievement = fields.some((f) =>
    ["achievement", "certification", "patent"].includes(f.key),
  );

  const overlay = document.createElement("div");
  overlay.id = "__form-filler-overlay__";
  Object.assign(overlay.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100vw",
    height: "100vh",
    background: "rgba(0,0,0,0.55)",
    zIndex: "2147483647",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "system-ui, sans-serif",
  });

  const box = document.createElement("div");
  Object.assign(box.style, {
    background: "#fff",
    borderRadius: "12px",
    padding: "28px",
    width: "420px",
    maxWidth: "92vw",
    maxHeight: "85vh",
    overflowY: "auto",
    boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
    color: "#111",
  });

  let html = `
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:20px">
      <div style="width:32px;height:32px;background:#4F46E5;border-radius:8px;display:flex;align-items:center;justify-content:center">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
      </div>
      <div>
        <div style="font-weight:700;font-size:16px">Auto Form Filler</div>
        <div style="font-size:12px;color:#666">Select details to fill</div>
      </div>
    </div>
  `;

  if (needsExperience && profile.experience?.length > 0) {
    html += `
      <div style="margin-bottom:16px">
        <label style="font-size:13px;font-weight:600;color:#333;display:block;margin-bottom:6px">Which experience entry?</label>
        <select id="__ff_exp__" style="width:100%;padding:8px 10px;border:1.5px solid #ddd;border-radius:8px;font-size:13px;background:#fafafa">
          ${profile.experience
            .map(
              (e, i) =>
                `<option value="${i}">${e.company || "Company " + (i + 1)} — ${e.role || "Role"} (${e.from || "?"} to ${e.to || "Present"})</option>`,
            )
            .join("")}
        </select>
      </div>
    `;
  }

  if (needsAchievement && profile.achievements?.length > 0) {
    html += `
      <div style="margin-bottom:16px">
        <label style="font-size:13px;font-weight:600;color:#333;display:block;margin-bottom:6px">Which achievement / certification / patent?</label>
        <select id="__ff_ach__" style="width:100%;padding:8px 10px;border:1.5px solid #ddd;border-radius:8px;font-size:13px;background:#fafafa">
          ${profile.achievements
            .map(
              (a, i) =>
                `<option value="${i}">[${a.type}] ${a.title || "Untitled"}</option>`,
            )
            .join("")}
        </select>
      </div>
    `;
  }

  // Address preference if generic address detected
  const hasGenericAddress = fields.some((f) => f.key === "address_generic");
  if (hasGenericAddress) {
    html += `
      <div style="margin-bottom:16px">
        <label style="font-size:13px;font-weight:600;color:#333;display:block;margin-bottom:6px">Generic "Address" field — use:</label>
        <div style="display:flex;gap:10px">
          <label style="display:flex;align-items:center;gap:6px;font-size:13px;cursor:pointer">
            <input type="radio" name="__ff_addr__" value="current" checked> Current address
          </label>
          <label style="display:flex;align-items:center;gap:6px;font-size:13px;cursor:pointer">
            <input type="radio" name="__ff_addr__" value="permanent"> Permanent address
          </label>
        </div>
      </div>
    `;
  }

  html += `
    <div style="display:flex;gap:10px;margin-top:20px">
      <button id="__ff_cancel__" style="flex:1;padding:10px;border:1.5px solid #ddd;border-radius:8px;background:#fff;cursor:pointer;font-size:14px;font-weight:500">Cancel</button>
      <button id="__ff_fill__" style="flex:2;padding:10px;border:none;border-radius:8px;background:#4F46E5;color:#fff;cursor:pointer;font-size:14px;font-weight:600">Fill Form</button>
    </div>
  `;

  box.innerHTML = html;
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  document.getElementById("__ff_cancel__").onclick = () => overlay.remove();
  document.getElementById("__ff_fill__").onclick = () => {
    const sel = {};

    const expSel = document.getElementById("__ff_exp__");
    if (expSel) sel.experienceIndex = parseInt(expSel.value);

    const achSel = document.getElementById("__ff_ach__");
    if (achSel) sel.achievementIndex = parseInt(achSel.value);

    const addrSel = document.querySelector('input[name="__ff_addr__"]:checked');
    if (addrSel) sel.addressPreference = addrSel.value;

    overlay.remove();
    onSubmit(sel);
  };
}

// -------- MAIN FILL FUNCTION --------
function fillForm(profile, selectedItems) {
  const rawFields = Array.from(
    document.querySelectorAll(
      "input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=checkbox]):not([type=radio]), textarea, [role='textbox'], [contenteditable='true']",
    ),
  );

  if (!rawFields.length) {
    alert("No fillable fields found on this page.");
    return;
  }

  const classifiedFields = rawFields
    .map((el) => ({ el, key: classifyField(el) }))
    .filter((f) => f.key !== null);

  let filled = 0;
  const skipped = [];

  classifiedFields.forEach(({ el, key }) => {
    // Handle address_generic using user preference
    let resolveKey = key;
    if (key === "address_generic") {
      resolveKey =
        selectedItems?.addressPreference === "permanent"
          ? "address_permanent"
          : "address_current";
    }

    const value = resolveValue(resolveKey, profile, selectedItems);

    if (value) {
      // Handle contenteditable differently
      if (el.getAttribute("contenteditable") === "true") {
        el.textContent = value;
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
      } else {
        setNativeValue(el, value);
      }
      filled++;
    } else {
      skipped.push(key);
    }
  });

  if (filled === 0) {
    alert(
      "⚠️ Form Filler: No fields were matched on this page.\n\n" +
        "This may be because:\n• The page uses unsupported field markup\n• Your profile is missing the required data\n\nPlease fill in the remaining fields manually.",
    );
    return;
  }

  const msg =
    `✅ Form Filler: ${filled} field(s) filled.\n\n` +
    (skipped.length
      ? `ℹ️ ${skipped.length} field(s) were not filled (no matching data):\n${skipped.join(", ")}\n\n`
      : "") +
    `⚠️ IMPORTANT: Please review all fields before submitting!`;

  alert(msg);
}

// -------- ENTRY POINT (with interactive UI when needed) --------
function handleFillRequest(profile) {
  const rawFields = Array.from(
    document.querySelectorAll(
      "input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=checkbox]):not([type=radio]), textarea, [role='textbox'], [contenteditable='true']",
    ),
  );

  const classifiedFields = rawFields
    .map((el) => ({ el, key: classifyField(el) }))
    .filter((f) => f.key !== null);

  const needsUI =
    classifiedFields.some((f) =>
      [
        "exp_company",
        "exp_role",
        "exp_from",
        "exp_to",
        "exp_description",
        "achievement",
        "certification",
        "patent",
        "address_generic",
      ].includes(f.key),
    ) &&
    (profile.experience?.length > 1 ||
      profile.achievements?.length > 0 ||
      classifiedFields.some((f) => f.key === "address_generic"));

  if (needsUI) {
    showSelectionUI(profile, classifiedFields, (selectedItems) => {
      fillForm(profile, selectedItems);
    });
  } else {
    fillForm(profile, {});
  }
}

// -------- LISTENER --------
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === "FILL_FORM") {
    handleFillRequest(msg.profile);
  }
});

// Expose on window so executeScript can call it directly (no sendMessage needed)
// Guard against re-injection re-registering the listener multiple times
if (!window.__formFillerLoaded) {
  window.__formFillerLoaded = true;
  window.handleFillRequest = handleFillRequest;
}
