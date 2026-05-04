// import { useEffect, useState } from "react";
// import { saveProfile, getProfile } from "../utils/storage";

// export default function ProfileForm() {
//   const [profile, setProfile] = useState(getDefaultProfile());

//   useEffect(() => {
//     let mounted = true;
//     (async () => {
//       const data = await getProfile();
//       if (data && mounted) setProfile(data);
//     })();
//     return () => (mounted = false);
//   }, []);

//   function getDefaultProfile() {
//     return {
//       name: "",
//       email: "",
//       phone: "",
//       dob: "",

//       address: {
//         current: { line1: "", line2: "", city: "", state: "", pincode: "" },
//         permanent: { line1: "", line2: "", city: "", state: "", pincode: "" }
//       },

//       social: { linkedin: "", twitter: "", medium: "" },

//       codingProfiles: [""],

//       education: {
//         tenth: { school: "", board: "", type: "percentage", value: "", max: 100 },
//         twelfth: { school: "", board: "", type: "percentage", value: "", max: 100 },
//         university: {
//           universityName: "",
//           collegeName: "",
//           type: "percentage",
//           value: "",
//           max: 100
//         }
//       },

//       experience: [
//         { company: "", role: "", from: "", to: "", description: "" }
//       ],

//       achievements: [
//         { type: "achievement", title: "", description: "", validTill: "", patentId: "" }
//       ]
//     };
//   }

//   const update = (path, value) => {
//     setProfile(prev => {
//       const newState = structuredClone(prev);
//       let obj = newState;
//       for (let i = 0; i < path.length - 1; i++) obj = obj[path[i]];
//       obj[path[path.length - 1]] = value;
//       return newState;
//     });
//   };

//   // ---------------- CODING ----------------
//   const addCoding = () =>
//     setProfile(prev => ({
//       ...prev,
//       codingProfiles: [...prev.codingProfiles, ""]
//     }));

//   const removeCoding = (i) =>
//     setProfile(prev => ({
//       ...prev,
//       codingProfiles: prev.codingProfiles.filter((_, idx) => idx !== i)
//     }));

//   const updateCoding = (i, val) => {
//     let updated = [...profile.codingProfiles];
//     updated[i] = val;
//     updated = [...new Set(updated)];
//     setProfile(prev => ({ ...prev, codingProfiles: updated }));
//   };

//   // ---------------- EXPERIENCE ----------------
//   const addExperience = () =>
//     setProfile(prev => ({
//       ...prev,
//       experience: [
//         ...prev.experience,
//         { company: "", role: "", from: "", to: "", description: "" }
//       ]
//     }));

//   const removeExperience = (i) =>
//     setProfile(prev => ({
//       ...prev,
//       experience: prev.experience.filter((_, idx) => idx !== i)
//     }));

//   // ---------------- ACHIEVEMENTS ----------------
//   const addAchievement = () =>
//     setProfile(prev => ({
//       ...prev,
//       achievements: [...prev.achievements, { type: "achievement" }]
//     }));

//   const removeAchievement = (i) =>
//     setProfile(prev => ({
//       ...prev,
//       achievements: prev.achievements.filter((_, idx) => idx !== i)
//     }));

//   const handleSave = async () => {
//     await saveProfile(profile);
//     alert("Saved successfully!");
//   };

//   return (
//     <div>

//       {/* PERSONAL */}
//       <h4>Personal Info</h4>
//       <input value={profile.name} onChange={e => update(["name"], e.target.value)} placeholder="Name" />
//       <input value={profile.email} onChange={e => update(["email"], e.target.value)} placeholder="Email" />
//       <input value={profile.phone} onChange={e => update(["phone"], e.target.value)} placeholder="Phone" />
//       <input type="date" value={profile.dob} onChange={e => update(["dob"], e.target.value)} />

//       {/* ADDRESS */}
//       <h4>Address</h4>
//       {["current", "permanent"].map(type => (
//         <div key={type}>
//           <h5>{type}</h5>
//           <input value={profile.address[type].line1} onChange={e => update(["address", type, "line1"], e.target.value)} placeholder="Line1" />
//           <input value={profile.address[type].line2} onChange={e => update(["address", type, "line2"], e.target.value)} placeholder="Line2" />
//           <input value={profile.address[type].city} onChange={e => update(["address", type, "city"], e.target.value)} placeholder="City" />
//           <input value={profile.address[type].state} onChange={e => update(["address", type, "state"], e.target.value)} placeholder="State" />
//           <input value={profile.address[type].pincode} onChange={e => update(["address", type, "pincode"], e.target.value)} placeholder="Pincode" />
//         </div>
//       ))}

//       {/* CODING */}
//       <h4>Coding Profiles</h4>
//       {profile.codingProfiles.map((cp, i) => (
//         <div key={i}>
//           <input value={cp} onChange={e => updateCoding(i, e.target.value)} />
//           <button onClick={() => removeCoding(i)}>Remove</button>
//         </div>
//       ))}
//       <button onClick={addCoding}>+ Add</button>

//       {/* EDUCATION */}
//       <h4>Education</h4>

//       {["tenth", "twelfth"].map(sec => {
//         const edu = profile.education[sec];

//         return (
//           <div key={sec}>
//             <h5>{sec}</h5>

//             <input value={edu.school} onChange={e => update(["education", sec, "school"], e.target.value)} placeholder="School" />
//             <input value={edu.board} onChange={e => update(["education", sec, "board"], e.target.value)} placeholder="Board" />

//             {/* TYPE */}
//             <select
//               value={edu.type}
//               onChange={(e) => {
//                 const type = e.target.value;
//                 update(["education", sec, "type"], type);

//                 if (type === "percentage") {
//                   update(["education", sec, "max"], 100);
//                 } else {
//                   update(["education", sec, "max"], "");
//                 }

//                 update(["education", sec, "value"], "");
//               }}
//             >
//               <option value="percentage">Percentage</option>
//               <option value="cgpa">CGPA</option>
//             </select>

//             {/* OBTAINED */}
//             <input
//               value={edu.value}
//               onChange={(e) => {
//                 const val = e.target.value;

//                 if (edu.type === "cgpa" && Number(val) > Number(edu.max)) {
//                   alert("Obtained cannot exceed maximum CGPA");
//                   return;
//                 }

//                 update(["education", sec, "value"], val);
//               }}
//               placeholder="Obtained"
//             />

//             {/* MAX ONLY FOR CGPA */}
//             {edu.type === "cgpa" && (
//               <input
//                 value={edu.max}
//                 onChange={e => update(["education", sec, "max"], e.target.value)}
//                 placeholder="Max CGPA"
//               />
//             )}
//           </div>
//         );
//       })}

//       {/* UNIVERSITY */}
//       <h5>University</h5>
//       <input value={profile.education.university.universityName} onChange={e => update(["education","university","universityName"], e.target.value)} placeholder="University Name" />
//       <input value={profile.education.university.collegeName} onChange={e => update(["education","university","collegeName"], e.target.value)} placeholder="College Name" />

//       <select
//         value={profile.education.university.type}
//         onChange={(e) => {
//           const type = e.target.value;
//           update(["education", "university", "type"], type);

//           if (type === "percentage") {
//             update(["education", "university", "max"], 100);
//           } else {
//             update(["education", "university", "max"], "");
//           }

//           update(["education", "university", "value"], "");
//         }}
//       >
//         <option value="percentage">Percentage</option>
//         <option value="cgpa">CGPA</option>
//       </select>

//       <input
//         value={profile.education.university.value}
//         onChange={(e) => {
//           const val = e.target.value;
//           const max = profile.education.university.max;

//           if (profile.education.university.type === "cgpa" && Number(val) > Number(max)) {
//             alert("Obtained cannot exceed maximum CGPA");
//             return;
//           }

//           update(["education", "university", "value"], val);
//         }}
//         placeholder="Obtained"
//       />

//       {profile.education.university.type === "cgpa" && (
//         <input
//           value={profile.education.university.max}
//           onChange={e => update(["education","university","max"], e.target.value)}
//           placeholder="Max CGPA"
//         />
//       )}

//       {/* EXPERIENCE */}
//       <h4>Experience</h4>
//       {profile.experience.map((exp, i) => (
//         <div key={i}>
//           <input value={exp.company} onChange={e => update(["experience", i, "company"], e.target.value)} placeholder="Company" />
//           <input value={exp.role} onChange={e => update(["experience", i, "role"], e.target.value)} placeholder="Role" />

//           {/* NEW FIELDS */}
//           <input type="date" value={exp.from} onChange={e => update(["experience", i, "from"], e.target.value)} />
//           <input type="date" value={exp.to} onChange={e => update(["experience", i, "to"], e.target.value)} />

//           <input value={exp.description} onChange={e => update(["experience", i, "description"], e.target.value)} placeholder="Description" />

//           <button onClick={() => removeExperience(i)}>Remove</button>
//         </div>
//       ))}
//       <button onClick={addExperience}>+ Add Experience</button>

//       {/* ACHIEVEMENTS */}
//       <h4>Achievements</h4>
//       {profile.achievements.map((a, i) => (
//         <div key={i}>
//           <select value={a.type} onChange={e => update(["achievements", i, "type"], e.target.value)}>
//             <option>achievement</option>
//             <option>certification</option>
//             <option>patent</option>
//           </select>
//           <input value={a.title} onChange={e => update(["achievements", i, "title"], e.target.value)} placeholder="Title" />
//           <input value={a.description} onChange={e => update(["achievements", i, "description"], e.target.value)} placeholder="Description" />
//           <button onClick={() => removeAchievement(i)}>Remove</button>
//         </div>
//       ))}
//       <button onClick={addAchievement}>+ Add</button>

//       <button onClick={handleSave}>Save</button>
//     </div>
//   );
// }
// import { useEffect, useState } from "react";
// import { saveProfile, getProfile } from "../utils/storage";

// export default function ProfileForm() {
//   const [profile, setProfile] = useState(getDefaultProfile());

//   useEffect(() => {
//     let mounted = true;
//     (async () => {
//       const data = await getProfile();
//       if (data && mounted) setProfile(data);
//     })();
//     return () => (mounted = false);
//   }, []);

//   function getDefaultProfile() {
//     return {
//       name: "",
//       email: "",
//       phone: "",
//       dob: "",

//       address: {
//         current: { line1: "", line2: "", city: "", state: "", pincode: "" },
//         permanent: { line1: "", line2: "", city: "", state: "", pincode: "" }
//       },

//       social: {
//         linkedin: "",
//         twitter: "",
//         others: [""]
//       },

//       codingProfiles: [""],

//       education: {
//         tenth: { school: "", board: "", type: "percentage", value: "", max: 100 },
//         twelfth: { school: "", board: "", type: "percentage", value: "", max: 100 },
//         university: {
//           universityName: "",
//           collegeName: "",
//           type: "percentage",
//           value: "",
//           max: 100
//         }
//       },

//       experience: [
//         { company: "", role: "", from: "", to: "", description: "" }
//       ],

//       achievements: [
//         { type: "achievement", title: "", description: "", validTill: "", patentId: "" }
//       ]
//     };
//   }

//   const update = (path, value) => {
//     setProfile(prev => {
//       const newState = structuredClone(prev);
//       let obj = newState;
//       for (let i = 0; i < path.length - 1; i++) obj = obj[path[i]];
//       obj[path[path.length - 1]] = value;
//       return newState;
//     });
//   };

//   // ---------- CODING ----------
//   const addCoding = () =>
//     setProfile(prev => ({
//       ...prev,
//       codingProfiles: [...prev.codingProfiles, ""]
//     }));

//   const removeCoding = (i) =>
//     setProfile(prev => ({
//       ...prev,
//       codingProfiles: prev.codingProfiles.filter((_, idx) => idx !== i)
//     }));

//   const updateCoding = (i, val) => {
//     let updated = [...profile.codingProfiles];
//     updated[i] = val;
//     updated = [...new Set(updated)];
//     setProfile(prev => ({ ...prev, codingProfiles: updated }));
//   };

//   // ---------- SOCIAL ----------
//   const addSocial = () =>
//     setProfile(prev => ({
//       ...prev,
//       social: {
//         ...prev.social,
//         others: [...prev.social.others, ""]
//       }
//     }));

//   const removeSocial = (i) =>
//     setProfile(prev => ({
//       ...prev,
//       social: {
//         ...prev.social,
//         others: prev.social.others.filter((_, idx) => idx !== i)
//       }
//     }));

//   const updateSocialOther = (i, val) => {
//     let updated = [...profile.social.others];
//     updated[i] = val;
//     updated = [...new Set(updated)];
//     setProfile(prev => ({
//       ...prev,
//       social: { ...prev.social, others: updated }
//     }));
//   };

//   // ---------- EXPERIENCE ----------
//   const addExperience = () =>
//     setProfile(prev => ({
//       ...prev,
//       experience: [...prev.experience, { company: "", role: "", from: "", to: "", description: "" }]
//     }));

//   const removeExperience = (i) =>
//     setProfile(prev => ({
//       ...prev,
//       experience: prev.experience.filter((_, idx) => idx !== i)
//     }));

//   // ---------- ACHIEVEMENTS ----------
//   const addAchievement = () =>
//     setProfile(prev => ({
//       ...prev,
//       achievements: [...prev.achievements, { type: "achievement", title: "", description: "" }]
//     }));

//   const removeAchievement = (i) =>
//     setProfile(prev => ({
//       ...prev,
//       achievements: prev.achievements.filter((_, idx) => idx !== i)
//     }));

//   const handleSave = async () => {
//     await saveProfile(profile);
//     alert("Saved successfully!");
//   };

//   return (
//     <div>

//       {/* PERSONAL */}
//       <h4>Personal Info</h4>
//       <input value={profile.name} onChange={e => update(["name"], e.target.value)} placeholder="Name" />
//       <input value={profile.email} onChange={e => update(["email"], e.target.value)} placeholder="Email" />
//       <input value={profile.phone} onChange={e => update(["phone"], e.target.value)} placeholder="Phone" />
//       <input type="date" value={profile.dob} onChange={e => update(["dob"], e.target.value)} />

//       {/* ADDRESS */}
//       <h4>Address</h4>
//       {["current", "permanent"].map(type => (
//         <div key={type}>
//           <h5>{type}</h5>
//           <input value={profile.address[type].line1} onChange={e => update(["address", type, "line1"], e.target.value)} placeholder="Line1" />
//           <input value={profile.address[type].line2} onChange={e => update(["address", type, "line2"], e.target.value)} placeholder="Line2" />
//           <input value={profile.address[type].city} onChange={e => update(["address", type, "city"], e.target.value)} placeholder="City" />
//           <input value={profile.address[type].state} onChange={e => update(["address", type, "state"], e.target.value)} placeholder="State" />
//           <input value={profile.address[type].pincode} onChange={e => update(["address", type, "pincode"], e.target.value)} placeholder="Pincode" />
//         </div>
//       ))}

//       {/* SOCIAL */}
//       <h4>Social</h4>
//       <input value={profile.social.linkedin} onChange={e => update(["social","linkedin"], e.target.value)} placeholder="LinkedIn" />
//       <input value={profile.social.twitter} onChange={e => update(["social","twitter"], e.target.value)} placeholder="Twitter" />

//       {profile.social.others.map((link, i) => (
//         <div key={i}>
//           <input value={link} onChange={e => updateSocialOther(i, e.target.value)} placeholder="Other Link" />
//           <button onClick={() => removeSocial(i)}>Remove</button>
//         </div>
//       ))}
//       <button onClick={addSocial}>+ Add</button>

//       {/* CODING */}
//       <h4>Coding Profiles</h4>
//       {profile.codingProfiles.map((cp, i) => (
//         <div key={i}>
//           <input value={cp} onChange={e => updateCoding(i, e.target.value)} />
//           <button onClick={() => removeCoding(i)}>Remove</button>
//         </div>
//       ))}
//       <button onClick={addCoding}>+ Add</button>

//       {/* EDUCATION */}
//       <h4>Education</h4>
//       {["tenth", "twelfth"].map(sec => {
//         const edu = profile.education[sec];

//         return (
//           <div key={sec}>
//             <h5>{sec}</h5>

//             <input value={edu.school} onChange={e => update(["education", sec, "school"], e.target.value)} placeholder="School" />
//             <input value={edu.board} onChange={e => update(["education", sec, "board"], e.target.value)} placeholder="Board" />

//             <select value={edu.type} onChange={(e) => {
//               const type = e.target.value;
//               update(["education", sec, "type"], type);
//               update(["education", sec, "max"], type === "percentage" ? 100 : "");
//               update(["education", sec, "value"], "");
//             }}>
//               <option value="percentage">Percentage</option>
//               <option value="cgpa">CGPA</option>
//             </select>

//             <input value={edu.value} onChange={(e) => {
//               const val = e.target.value;
//               if (edu.type === "cgpa" && Number(val) > Number(edu.max)) {
//                 alert("Invalid CGPA");
//                 return;
//               }
//               update(["education", sec, "value"], val);
//             }} placeholder="Obtained" />

//             {edu.type === "cgpa" && (
//               <input value={edu.max} onChange={e => update(["education", sec, "max"], e.target.value)} placeholder="Max CGPA" />
//             )}
//           </div>
//         );
//       })}

//       {/* UNIVERSITY */}
// <h5>University</h5>

// <input
//   value={profile.education.university.universityName}
//   onChange={e => update(["education","university","universityName"], e.target.value)}
//   placeholder="University Name"
// />

// <input
//   value={profile.education.university.collegeName}
//   onChange={e => update(["education","university","collegeName"], e.target.value)}
//   placeholder="College Name"
// />

// {/* ✅ ADD THIS (CGPA / PERCENTAGE) */}
// <select
//   value={profile.education.university.type}
//   onChange={(e) => {
//     const type = e.target.value;

//     update(["education","university","type"], type);

//     if (type === "percentage") {
//       update(["education","university","max"], 100);
//     } else {
//       update(["education","university","max"], "");
//     }

//     update(["education","university","value"], "");
//   }}
// >
//   <option value="percentage">Percentage</option>
//   <option value="cgpa">CGPA</option>
// </select>

// <input
//   value={profile.education.university.value}
//   onChange={(e) => {
//     const val = e.target.value;
//     const max = profile.education.university.max;

//     if (profile.education.university.type === "cgpa" && Number(val) > Number(max)) {
//       alert("Obtained cannot exceed maximum CGPA");
//       return;
//     }

//     update(["education","university","value"], val);
//   }}
//   placeholder="Obtained"
// />

// {profile.education.university.type === "cgpa" && (
//   <input
//     value={profile.education.university.max}
//     onChange={e => update(["education","university","max"], e.target.value)}
//     placeholder="Max CGPA"
//   />
// )}

//       {/* EXPERIENCE */}
//       <h4>Experience</h4>
//       {profile.experience.map((exp, i) => (
//         <div key={i}>
//           <input value={exp.company} onChange={e => update(["experience", i, "company"], e.target.value)} placeholder="Company" />
//           <input value={exp.role} onChange={e => update(["experience", i, "role"], e.target.value)} placeholder="Role" />
//           <input type="date" value={exp.from} onChange={e => update(["experience", i, "from"], e.target.value)} />
//           <input type="date" value={exp.to} onChange={e => update(["experience", i, "to"], e.target.value)} />
//           <input value={exp.description} onChange={e => update(["experience", i, "description"], e.target.value)} placeholder="Description" />
//           <button onClick={() => removeExperience(i)}>Remove</button>
//         </div>
//       ))}
//       <button onClick={addExperience}>+ Add Experience</button>

//       {/* ACHIEVEMENTS */}
//       <h4>Achievements</h4>
//       {profile.achievements.map((a, i) => (
//         <div key={i}>
//           <select value={a.type} onChange={e => update(["achievements", i, "type"], e.target.value)}>
//             <option>achievement</option>
//             <option>certification</option>
//             <option>patent</option>
//           </select>

//           <input value={a.title} onChange={e => update(["achievements", i, "title"], e.target.value)} placeholder="Title" />

//           {a.type === "certification" && (
//   <>
//     <input
//       type="date"
//       value={a.validTill}
//       onChange={e =>
//         update(["achievements", i, "validTill"], e.target.value)
//       }
//     />

//     <button
//       onClick={() => {
//         const futureDate = new Date();
//         futureDate.setFullYear(futureDate.getFullYear() + 100);

//         const formatted = futureDate.toISOString().split("T")[0];

//         update(["achievements", i, "validTill"], formatted);
//       }}
//     >
//       Forever
//     </button>
//   </>
// )}

//           {a.type === "patent" && (
//             <input value={a.patentId} onChange={e => update(["achievements", i, "patentId"], e.target.value)} placeholder="Patent ID" />
//           )}

//           {a.type === "certification" && (
//             <>
//               <input type="date" value={a.validTill} onChange={e => update(["achievements", i, "validTill"], e.target.value)} />
//               <button onClick={() => update(["achievements", i, "validTill"], "NA")}>Forever</button>
//             </>
//           )}

//           <button onClick={() => removeAchievement(i)}>Remove</button>
//         </div>
//       ))}
//       <button onClick={addAchievement}>+ Add</button>

//       <button onClick={handleSave}>Save</button>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { saveProfile, getProfile } from "../utils/storage";

function getDefaultProfile() {
  return {
    name: "",
    email: "",
    phone: "",
    dob: "",

    address: {
      current: { line1: "", line2: "", city: "", state: "", pincode: "" },
      permanent: { line1: "", line2: "", city: "", state: "", pincode: "" },
    },

    social: {
      linkedin: "",
      twitter: "",
      github: "",
      portfolio: "",
      medium: "",
      others: [],
    },

    codingProfiles: [""],

    education: {
      tenth: {
        school: "",
        board: "",
        type: "percentage",
        value: "",
        max: 100,
      },
      twelfth: {
        school: "",
        board: "",
        type: "percentage",
        value: "",
        max: 100,
        isDiploma: false,
      },
      university: {
        universityName: "",
        collegeName: "",
        course: "",
        stream: "",
        type: "percentage",
        value: "",
        max: 100,
        passingYear: "",
      },
    },

    experience: [
      {
        company: "",
        role: "",
        from: "",
        to: "",
        isCurrentlyWorking: false,
        description: "",
      },
    ],

    achievements: [
      {
        type: "achievement",
        title: "",
        description: "",
        validTill: "",
        isLifetime: false,
        patentId: "",
      },
    ],
  };
}

export default function ProfileForm() {
  const [profile, setProfile] = useState(getDefaultProfile());

  useEffect(() => {
    let mounted = true;
    (async () => {
      const data = await getProfile();
      if (data && mounted) setProfile(data);
    })();
    return () => (mounted = false);
  }, []);

  // -------- GENERIC DEEP UPDATER --------
  const update = (path, value) => {
    setProfile((prev) => {
      const next = structuredClone(prev);
      let obj = next;
      for (let i = 0; i < path.length - 1; i++) obj = obj[path[i]];
      obj[path[path.length - 1]] = value;
      return next;
    });
  };

  // -------- CODING PROFILES --------
  const addCoding = () =>
    setProfile((p) => ({ ...p, codingProfiles: [...p.codingProfiles, ""] }));

  const removeCoding = (i) =>
    setProfile((p) => ({
      ...p,
      codingProfiles: p.codingProfiles.filter((_, idx) => idx !== i),
    }));

  const updateCoding = (i, val) => {
    setProfile((p) => {
      const updated = [...p.codingProfiles];
      updated[i] = val;
      // Deduplicate on blur (not while typing)
      return { ...p, codingProfiles: updated };
    });
  };

  const deduplicateCoding = () => {
    setProfile((p) => ({
      ...p,
      codingProfiles: [...new Set(p.codingProfiles.filter(Boolean))],
    }));
  };

  // -------- OTHER SOCIAL --------
  const addSocial = () =>
    setProfile((p) => ({
      ...p,
      social: { ...p.social, others: [...p.social.others, ""] },
    }));

  const removeSocial = (i) =>
    setProfile((p) => ({
      ...p,
      social: {
        ...p.social,
        others: p.social.others.filter((_, idx) => idx !== i),
      },
    }));

  const updateSocialOther = (i, val) => {
    const updated = [...profile.social.others];
    updated[i] = val;
    update(["social", "others"], updated);
  };

  // -------- EXPERIENCE --------
  const addExperience = () =>
    setProfile((p) => ({
      ...p,
      experience: [
        ...p.experience,
        { company: "", role: "", from: "", to: "", isCurrentlyWorking: false, description: "" },
      ],
    }));

  const removeExperience = (i) =>
    setProfile((p) => ({
      ...p,
      experience: p.experience.filter((_, idx) => idx !== i),
    }));

  // -------- ACHIEVEMENTS --------
  const addAchievement = () =>
    setProfile((p) => ({
      ...p,
      achievements: [
        ...p.achievements,
        { type: "achievement", title: "", description: "", validTill: "", isLifetime: false, patentId: "" },
      ],
    }));

  const removeAchievement = (i) =>
    setProfile((p) => ({
      ...p,
      achievements: p.achievements.filter((_, idx) => idx !== i),
    }));

  // -------- SAVE --------
  const handleSave = async () => {
    // Validate at least 1 coding profile
    const validCoding = profile.codingProfiles.filter(Boolean);
    if (validCoding.length === 0) {
      alert("Please add at least one coding profile link (LeetCode, Codeforces, etc.)");
      return;
    }

    if (!profile.name || !profile.email) {
      alert("Name and Email are required.");
      return;
    }

    // Save with deduped coding profiles
    await saveProfile({ ...profile, codingProfiles: [...new Set(validCoding)] });
    alert("Profile saved successfully!");
  };

  const s = {
    section: { marginBottom: 20, borderTop: "1px solid #e5e7eb", paddingTop: 16 },
    label: { fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 4 },
    input: { width: "100%", padding: "7px 10px", border: "1px solid #d1d5db", borderRadius: 6, fontSize: 13, boxSizing: "border-box", marginBottom: 8 },
    select: { width: "100%", padding: "7px 10px", border: "1px solid #d1d5db", borderRadius: 6, fontSize: 13, marginBottom: 8, background: "#fff" },
    row: { display: "flex", gap: 8 },
    btnSmall: { padding: "4px 10px", fontSize: 12, border: "1px solid #d1d5db", borderRadius: 6, background: "#f9fafb", cursor: "pointer" },
    btnDanger: { padding: "4px 10px", fontSize: 12, border: "1px solid #fca5a5", borderRadius: 6, background: "#fff1f2", color: "#b91c1c", cursor: "pointer" },
    btnPrimary: { width: "100%", padding: "10px", background: "#4F46E5", color: "#fff", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer", marginTop: 8 },
    h4: { fontSize: 14, fontWeight: 700, color: "#111827", margin: "0 0 12px" },
    h5: { fontSize: 13, fontWeight: 600, color: "#374151", margin: "0 0 8px" },
    card: { background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 8, padding: 12, marginBottom: 10 },
    checkbox: { display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#374151", marginBottom: 8 },
  };

  return (
    <div style={{ padding: 16, fontSize: 13 }}>
      <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16, color: "#4F46E5" }}>
        📋 Profile Setup
      </div>

      {/* ─── PERSONAL ─── */}
      <div style={s.section}>
        <div style={s.h4}>Personal Info</div>
        <label style={s.label}>Full Name *</label>
        <input style={s.input} value={profile.name} onChange={(e) => update(["name"], e.target.value)} placeholder="e.g. Rahul Sharma" />
        <label style={s.label}>Email *</label>
        <input style={s.input} type="email" value={profile.email} onChange={(e) => update(["email"], e.target.value)} placeholder="email@example.com" />
        <label style={s.label}>Phone *</label>
        <input style={s.input} value={profile.phone} onChange={(e) => update(["phone"], e.target.value)} placeholder="+91 9876543210" />
        <label style={s.label}>Date of Birth *</label>
        <input style={s.input} type="date" value={profile.dob} onChange={(e) => update(["dob"], e.target.value)} />
      </div>

      {/* ─── ADDRESS ─── */}
      <div style={s.section}>
        <div style={s.h4}>Address</div>
        {["current", "permanent"].map((type) => (
          <div key={type} style={s.card}>
            <div style={s.h5}>{type === "current" ? "📍 Current Address" : "🏠 Permanent Address"}</div>
            <input style={s.input} value={profile.address[type].line1} onChange={(e) => update(["address", type, "line1"], e.target.value)} placeholder="Line 1 (House / Flat No.)" />
            <input style={s.input} value={profile.address[type].line2} onChange={(e) => update(["address", type, "line2"], e.target.value)} placeholder="Line 2 (Street / Area)" />
            <div style={s.row}>
              <input style={{ ...s.input, flex: 1 }} value={profile.address[type].city} onChange={(e) => update(["address", type, "city"], e.target.value)} placeholder="City" />
              <input style={{ ...s.input, flex: 1 }} value={profile.address[type].state} onChange={(e) => update(["address", type, "state"], e.target.value)} placeholder="State" />
            </div>
            <input style={s.input} value={profile.address[type].pincode} onChange={(e) => update(["address", type, "pincode"], e.target.value)} placeholder="Pincode / ZIP" />
          </div>
        ))}
      </div>

      {/* ─── SOCIAL ─── */}
      <div style={s.section}>
        <div style={s.h4}>Social & Online Presence</div>
        <label style={s.label}>LinkedIn *</label>
        <input style={s.input} value={profile.social.linkedin} onChange={(e) => update(["social", "linkedin"], e.target.value)} placeholder="https://linkedin.com/in/yourprofile" />
        <label style={s.label}>GitHub</label>
        <input style={s.input} value={profile.social.github} onChange={(e) => update(["social", "github"], e.target.value)} placeholder="https://github.com/yourusername" />
        <label style={s.label}>Portfolio / Personal Website</label>
        <input style={s.input} value={profile.social.portfolio} onChange={(e) => update(["social", "portfolio"], e.target.value)} placeholder="https://yourportfolio.com" />
        <label style={s.label}>Twitter / X (optional)</label>
        <input style={s.input} value={profile.social.twitter} onChange={(e) => update(["social", "twitter"], e.target.value)} placeholder="https://twitter.com/handle" />
        <label style={s.label}>Medium / Substack (optional)</label>
        <input style={s.input} value={profile.social.medium} onChange={(e) => update(["social", "medium"], e.target.value)} placeholder="https://medium.com/@yourname" />
        {profile.social.others.map((link, i) => (
          <div key={i} style={s.row}>
            <input style={{ ...s.input, flex: 1, marginBottom: 0 }} value={link} onChange={(e) => updateSocialOther(i, e.target.value)} placeholder="Other link" />
            <button style={s.btnDanger} onClick={() => removeSocial(i)}>Remove</button>
          </div>
        ))}
        <button style={{ ...s.btnSmall, marginTop: 8 }} onClick={addSocial}>+ Add other link</button>
      </div>

      {/* ─── CODING PROFILES ─── */}
      <div style={s.section}>
        <div style={s.h4}>Competitive Coding Profiles (min. 1) *</div>
        {profile.codingProfiles.map((cp, i) => (
          <div key={i} style={s.row}>
            <input
              style={{ ...s.input, flex: 1, marginBottom: 0 }}
              value={cp}
              onChange={(e) => updateCoding(i, e.target.value)}
              onBlur={deduplicateCoding}
              placeholder="https://leetcode.com/u/username"
            />
            {profile.codingProfiles.length > 1 && (
              <button style={s.btnDanger} onClick={() => removeCoding(i)}>Remove</button>
            )}
          </div>
        ))}
        <button style={{ ...s.btnSmall, marginTop: 8 }} onClick={addCoding}>+ Add profile</button>
      </div>

      {/* ─── EDUCATION ─── */}
      <div style={s.section}>
        <div style={s.h4}>Education</div>

        {/* 10th */}
        <div style={s.card}>
          <div style={s.h5}>10th Standard (SSC)</div>
          <label style={s.label}>School Name *</label>
          <input style={s.input} value={profile.education.tenth.school} onChange={(e) => update(["education", "tenth", "school"], e.target.value)} placeholder="School Name" />
          <label style={s.label}>Board *</label>
          <select style={s.select} value={profile.education.tenth.board} onChange={(e) => update(["education", "tenth", "board"], e.target.value)}>
            <option value="">Select Board</option>
            <option value="CBSE">CBSE</option>
            <option value="ICSE">ICSE</option>
            <option value="State Board">State Board</option>
            <option value="Other">Other</option>
          </select>
          <GradeInput
            edu={profile.education.tenth}
            onTypeChange={(t) => { update(["education","tenth","type"], t); update(["education","tenth","max"], t === "percentage" ? 100 : ""); update(["education","tenth","value"], ""); }}
            onValueChange={(v) => { if (profile.education.tenth.type === "cgpa" && Number(v) > Number(profile.education.tenth.max)) { alert("Obtained cannot exceed maximum CGPA"); return; } update(["education","tenth","value"], v); }}
            onMaxChange={(v) => update(["education","tenth","max"], v)}
            s={s}
          />
        </div>

        {/* 12th / Diploma */}
        <div style={s.card}>
          <div style={s.row}>
            <div style={s.h5}>12th Standard (HSC)</div>
            <label style={{ ...s.checkbox, marginLeft: "auto", marginBottom: 0 }}>
              <input type="checkbox" checked={!!profile.education.twelfth.isDiploma} onChange={(e) => update(["education","twelfth","isDiploma"], e.target.checked)} />
              Diploma instead
            </label>
          </div>
          <label style={s.label}>{profile.education.twelfth.isDiploma ? "Institute" : "School"} Name *</label>
          <input style={s.input} value={profile.education.twelfth.school} onChange={(e) => update(["education","twelfth","school"], e.target.value)} placeholder={profile.education.twelfth.isDiploma ? "Polytechnic / Institute Name" : "School Name"} />
          {!profile.education.twelfth.isDiploma && (
            <>
              <label style={s.label}>Board *</label>
              <select style={s.select} value={profile.education.twelfth.board} onChange={(e) => update(["education","twelfth","board"], e.target.value)}>
                <option value="">Select Board</option>
                <option value="CBSE">CBSE</option>
                <option value="ICSE">ICSE</option>
                <option value="State Board">State Board</option>
                <option value="Other">Other</option>
              </select>
            </>
          )}
          <GradeInput
            edu={profile.education.twelfth}
            onTypeChange={(t) => { update(["education","twelfth","type"], t); update(["education","twelfth","max"], t === "percentage" ? 100 : ""); update(["education","twelfth","value"], ""); }}
            onValueChange={(v) => { if (profile.education.twelfth.type === "cgpa" && Number(v) > Number(profile.education.twelfth.max)) { alert("Obtained cannot exceed maximum CGPA"); return; } update(["education","twelfth","value"], v); }}
            onMaxChange={(v) => update(["education","twelfth","max"], v)}
            s={s}
          />
        </div>

        {/* University */}
        <div style={s.card}>
          <div style={s.h5}>🎓 University / College</div>
          <label style={s.label}>University Name *</label>
          <input style={s.input} value={profile.education.university.universityName} onChange={(e) => update(["education","university","universityName"], e.target.value)} placeholder="e.g. Dr. APJ Abdul Kalam Technical University" />
          <label style={s.label}>College Name *</label>
          <input style={s.input} value={profile.education.university.collegeName} onChange={(e) => update(["education","university","collegeName"], e.target.value)} placeholder="e.g. Institute of Engineering & Technology" />
          <div style={s.row}>
            <div style={{ flex: 1 }}>
              <label style={s.label}>Course / Degree *</label>
              <input style={s.input} value={profile.education.university.course} onChange={(e) => update(["education","university","course"], e.target.value)} placeholder="e.g. B.Tech" />
            </div>
            <div style={{ flex: 1 }}>
              <label style={s.label}>Stream / Branch *</label>
              <input style={s.input} value={profile.education.university.stream} onChange={(e) => update(["education","university","stream"], e.target.value)} placeholder="e.g. Computer Science" />
            </div>
          </div>
          <label style={s.label}>Year of Passing</label>
          <input style={s.input} value={profile.education.university.passingYear} onChange={(e) => update(["education","university","passingYear"], e.target.value)} placeholder="e.g. 2024" />
          <GradeInput
            edu={profile.education.university}
            onTypeChange={(t) => { update(["education","university","type"], t); update(["education","university","max"], t === "percentage" ? 100 : ""); update(["education","university","value"], ""); }}
            onValueChange={(v) => { if (profile.education.university.type === "cgpa" && Number(v) > Number(profile.education.university.max)) { alert("Obtained cannot exceed maximum CGPA"); return; } update(["education","university","value"], v); }}
            onMaxChange={(v) => update(["education","university","max"], v)}
            s={s}
          />
        </div>
      </div>

      {/* ─── EXPERIENCE ─── */}
      <div style={s.section}>
        <div style={s.h4}>Work Experience</div>
        {profile.experience.map((exp, i) => (
          <div key={i} style={s.card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div style={s.h5}>Experience #{i + 1}</div>
              {profile.experience.length > 1 && (
                <button style={s.btnDanger} onClick={() => removeExperience(i)}>Remove</button>
              )}
            </div>
            <label style={s.label}>Company / Organisation *</label>
            <input style={s.input} value={exp.company} onChange={(e) => update(["experience", i, "company"], e.target.value)} placeholder="Company Name" />
            <label style={s.label}>Position / Role *</label>
            <input style={s.input} value={exp.role} onChange={(e) => update(["experience", i, "role"], e.target.value)} placeholder="e.g. Software Engineer" />
            <div style={s.row}>
              <div style={{ flex: 1 }}>
                <label style={s.label}>From *</label>
                <input style={s.input} type="month" value={exp.from} onChange={(e) => update(["experience", i, "from"], e.target.value)} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={s.label}>To {exp.isCurrentlyWorking ? "(Currently working)" : "*"}</label>
                <input style={s.input} type="month" value={exp.to} disabled={exp.isCurrentlyWorking} onChange={(e) => update(["experience", i, "to"], e.target.value)} />
              </div>
            </div>
            <label style={s.checkbox}>
              <input type="checkbox" checked={!!exp.isCurrentlyWorking} onChange={(e) => { update(["experience", i, "isCurrentlyWorking"], e.target.checked); if (e.target.checked) update(["experience", i, "to"], ""); }} />
              Currently working here
            </label>
            <label style={s.label}>Description / Responsibilities</label>
            <textarea style={{ ...s.input, minHeight: 64, resize: "vertical" }} value={exp.description} onChange={(e) => update(["experience", i, "description"], e.target.value)} placeholder="Briefly describe your role and key responsibilities..." />
          </div>
        ))}
        <button style={s.btnSmall} onClick={addExperience}>+ Add Experience</button>
      </div>

      {/* ─── ACHIEVEMENTS ─── */}
      <div style={s.section}>
        <div style={s.h4}>Achievements / Certifications / Patents</div>
        {profile.achievements.map((a, i) => (
          <div key={i} style={s.card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <select style={{ ...s.select, width: "auto", marginBottom: 0, fontWeight: 600 }} value={a.type} onChange={(e) => update(["achievements", i, "type"], e.target.value)}>
                <option value="achievement">🏆 Achievement</option>
                <option value="certification">📜 Certification</option>
                <option value="patent">📝 Patent</option>
              </select>
              <button style={s.btnDanger} onClick={() => removeAchievement(i)}>Remove</button>
            </div>

            <label style={s.label}>Title *</label>
            <input style={s.input} value={a.title} onChange={(e) => update(["achievements", i, "title"], e.target.value)} placeholder={a.type === "patent" ? "Patent Title" : a.type === "certification" ? "Certification Name" : "Achievement Title"} />

            {a.type === "achievement" && (
              <>
                <label style={s.label}>Description</label>
                <textarea style={{ ...s.input, minHeight: 52, resize: "vertical" }} value={a.description} onChange={(e) => update(["achievements", i, "description"], e.target.value)} placeholder="Describe the achievement..." />
              </>
            )}

            {a.type === "certification" && (
              <>
                <label style={s.label}>Valid Till</label>
                {!a.isLifetime && (
                  <input style={s.input} type="date" value={a.validTill} onChange={(e) => update(["achievements", i, "validTill"], e.target.value)} />
                )}
                <label style={s.checkbox}>
                  <input type="checkbox" checked={!!a.isLifetime} onChange={(e) => { update(["achievements", i, "isLifetime"], e.target.checked); if (e.target.checked) update(["achievements", i, "validTill"], "NA"); }} />
                  Valid forever / Lifetime
                </label>
              </>
            )}

            {a.type === "patent" && (
              <>
                <label style={s.label}>Patent Number *</label>
                <input style={s.input} value={a.patentId} onChange={(e) => update(["achievements", i, "patentId"], e.target.value)} placeholder="e.g. IN202311012345" />
                <label style={s.label}>Description</label>
                <textarea style={{ ...s.input, minHeight: 52, resize: "vertical" }} value={a.description} onChange={(e) => update(["achievements", i, "description"], e.target.value)} placeholder="Brief description of the patent..." />
              </>
            )}
          </div>
        ))}
        <button style={s.btnSmall} onClick={addAchievement}>+ Add Achievement</button>
      </div>

      <button style={s.btnPrimary} onClick={handleSave}>💾 Save Profile</button>
    </div>
  );
}

// -------- SHARED GRADE INPUT COMPONENT --------
function GradeInput({ edu, onTypeChange, onValueChange, onMaxChange, s }) {
  return (
    <>
      <label style={s.label}>Grade Type *</label>
      <select style={s.select} value={edu.type} onChange={(e) => onTypeChange(e.target.value)}>
        <option value="percentage">Percentage (out of 100)</option>
        <option value="cgpa">CGPA</option>
      </select>
      {edu.type === "cgpa" && (
        <>
          <label style={s.label}>Maximum CGPA (scale) *</label>
          <select style={s.select} value={edu.max} onChange={(e) => onMaxChange(e.target.value)}>
            <option value="">Select scale</option>
            <option value="10">Out of 10</option>
            <option value="5">Out of 5</option>
            <option value="4">Out of 4</option>
          </select>
        </>
      )}
      <label style={s.label}>{edu.type === "cgpa" ? "CGPA Obtained *" : "Percentage *"}</label>
      <input
        style={s.input}
        type="number"
        min="0"
        max={edu.type === "percentage" ? 100 : edu.max}
        step="0.01"
        value={edu.value}
        onChange={(e) => onValueChange(e.target.value)}
        placeholder={edu.type === "percentage" ? "e.g. 87.5" : `e.g. 8.5 (out of ${edu.max || "?"})`}
      />
    </>
  );
}