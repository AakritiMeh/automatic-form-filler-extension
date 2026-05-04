import ProfileForm from "./components/ProfileForm";
import ImportExport from "./components/ImportExport";
import Buttons from "./components/Buttons";

export default function App() {
  return (
    <div className="container">
      <h2>Auto Form Filler</h2>
      <ProfileForm />
      <Buttons />
      <ImportExport />
    </div>
  );
}