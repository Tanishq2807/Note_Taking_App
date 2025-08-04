import {useState} from "react";
import {Link, useNavigate} from "react-router";
import {ArrowLeftIcon} from "lucide-react";
import toast from "react-hot-toast";
import api from "../lib/axios.ts";

function CreateNote() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e: { preventDefault: () => void; }) => {
        e.preventDefault();

        if(!title.trim() || !content.trim()) {
            toast.error("Please fill all the fields");
            return;
        }

        setLoading(true);
        try {
            await api.post("/notes", {title, content});
            toast.success("Note created successfully.");
            navigate("/");
        }
        catch (e) {
            console.log(e);
            toast.error("Error creating note.");
        }
        finally {
            setLoading(false);
        }


        console.log("title: ", title);
    }

    return (
        <div className={"min-h-screen bg-base-200"}>
            <div className={"mx-auto container px-4 py-8"}>
                <div className={"max-w-2xl mx-auto"}>
                    <Link to={"/"} className={"btn btn-ghost py-6 my-6"}>
                        <ArrowLeftIcon className={"size-4"}/>
                        Back to Notes
                    </Link>
                    <div className={"card"}>
                        <div className={"card-body text-base-content font-mono bg-base-100/90 flex rounded-box"}>
                            <h2 className={"card-title text-3xl mb-4"}>Create Note</h2>
                            <form onSubmit={handleSubmit}>
                                <div className={"form-control flex flex-col mb-4 gap-2"}>
                                    <label className={"label"}>
                                        <span className={"label-text text-xl"}>Note Title</span>
                                    </label>
                                    <input type={'text'} placeholder={'Title'} value={title} onChange={(e) => setTitle(e.target.value)} className={"input input-bordered w-full"}/>
                                </div>
                                <div className={"form-control flex flex-col mb-4 gap-2"}>
                                    <label className={"label"}>
                                        <span className={"label-text text-xl"}>Content</span>
                                    </label>
                                    <textarea placeholder={'Enter the note here....'} value={content} onChange={(e) => setContent(e.target.value)} className={"input input-bordered textarea-md h-[7rem] py-2 w-full mb-3"}/>
                                </div>
                                <div className={"form-control flex justify-end"}>
                                    <button className={"btn btn-primary"} type={"submit"} disabled={loading}>
                                        {loading ? "Creating..." : "Create Note"}
                                    </button>
                                </div>
                            </form>
                    </div>
                </div>
            </div>
        </div>
        </div>
    );
}

export default CreateNote;
