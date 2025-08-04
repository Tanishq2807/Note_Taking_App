import {Link, useNavigate} from "react-router";
import {PenSquareIcon, TrashIcon} from "lucide-react";
import {formatDate} from "../lib/util.tsx";
import api from "../lib/axios.ts";
import toast from "react-hot-toast";
import type {Dispatch, MouseEvent, SetStateAction} from "react";

interface NoteCardProps {
    note?: any,
    key?: any,
    setNote: Dispatch<SetStateAction<never[]>>;
}

// @ts-ignore
function NoteCard({ note, setNote }: NoteCardProps) {
    const navigate = useNavigate();

    const handleDelete = async (
        e: MouseEvent<SVGSVGElement, globalThis.MouseEvent>,
        note_id: string
    ) => {
        e.preventDefault();
        if (!window.confirm("Are you sure you want to delete this note?")) return;

        try {
            await api.delete(`/notes/${note_id}`);
            // @ts-ignore
            setNote((prevNotes: any[]) => prevNotes.filter((n) => n._id !== note_id));
            toast.success("Note deleted successfully.");
        } catch (e) {
            console.error(e);
            toast.error("Error deleting note.");
        } finally {
            navigate("/");
        }
    };

    return (
        <Link
            to={`/notes/${note._id}`}
            className="card bg-base-100 mt-0 hover:shadow-lg transition-all duration-200 border-2 border-solid hover:border-t-4"
        >
            <div className="card-body">
                <h3 className="card-title text-base-content">{note.title}</h3>
                <p className="card-text text-base-content/70 line-clamp-3">
                    {note.content}
                </p>
                <div className="flex justify-between items-center mt-4">
                    <span>{formatDate(new Date(note.createdAt))}</span>
                    <div className="flex gap-1 items-center">
                        <button className="btn btn-ghost btn-xs">
                            <PenSquareIcon className="size-4" />
                        </button>
                        <button className="btn btn-ghost btn-xs text-error">
                            <TrashIcon
                                className="size-4"
                                onClick={(e) => handleDelete(e, note._id)}
                            />
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    );
}

export default NoteCard;