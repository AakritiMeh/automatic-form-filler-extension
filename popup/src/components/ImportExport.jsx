import { getRawData, setRawData } from "../utils/storage";
import { validateProfile } from "../utils/validators";

export default function ImportExport() {

  async function exportData() {
    const data = await getRawData();

    const blob = new Blob([JSON.stringify(data, null, 2)]);
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "profile.json";
    a.click();
  }

  function importData(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = async (event) => {
      try {
        const data = JSON.parse(event.target.result);

        if (!data.version || !data.profile) throw new Error();

        if (!validateProfile(data.profile)) throw new Error();

        if (!confirm("Overwrite existing profile?")) return;

        await setRawData(data);

        alert("Imported!");
      } catch {
        alert("Invalid file");
      }
    };

    reader.readAsText(file);
  }

  return (
    <>
      <button onClick={exportData}>Export</button>
      <input type="file" onChange={importData} />
    </>
  );
}