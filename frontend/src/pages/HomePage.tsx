import {useEffect, useState} from "react";
import NavBar from "../components/NavBar";
import toast from "react-hot-toast";
import NoteCard from "../components/NoteCard.tsx";
import api from "../lib/axios.ts"
import NotesNotFound from "../components/NotesNotFound.tsx";

function HomePage() {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try{
                const response = await api.get("/notes");
                console.log(response.data);
                setNotes(response.data);
            }
            catch (e) {
                console.log(e);
                toast.error("Error fetching notes.");
            }
            finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    return (
        <div className="minh-screen">
            <NavBar />
            <div className={"mx-auto max-w-6xl px-4 py-6"}>
                {loading && <div className={"text-primary text-center py-10"}>Loading...</div>}
                {notes.length > 0 && (
                    <div className={"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"}>
                        {notes.map((note) => (
                            <NoteCard key ={note["_id"]} note = {note} setNote={setNotes}/>
                        ))}
                    </div>
                )}
                {notes.length === 0 && <NotesNotFound />}
            </div>
        </div>
    );
}

export default HomePage;