import HomePage from "./pages/HomePage.tsx";
import {Route, Routes} from "react-router";
import CreateNote from "./pages/CreateNote.tsx";
import NoteDetailsPage from "./pages/NoteDetailsPage.tsx";


function App() {
    return (
        <div className={'relative'}>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/create" element={<CreateNote />} />
                <Route path="/notes/:id" element={<NoteDetailsPage />} />
            </Routes>
        </div>
    );
}

export default App;