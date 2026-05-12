import { useEffect, useState } from "react";
import { NoteCard } from "../components/NoteCard";
import { NewNoteDialog } from "../components/NewNoteDialog";
import { NotesAPI } from "@/lib/api";

export default function Dashboard({ frontendUserId }) {
    const [notes, setNotes] = useState([]);
    const [status, setStatus] = useState("idle");
    const [error, setError] = useState("");

    console.log("frontendUserId:", frontendUserId); // Debug

    useEffect(() => {
        (async () => {
            try {
                setStatus("loading");
                const data = await NotesAPI.list({ userId: frontendUserId });
                console.log("Notes loaded:", data); // Debug
                const notesArray = Array.isArray(data) ? data : data?.notes || [];
                setNotes(notesArray);
                setStatus("success");
            } catch (err) {
                console.error("Load error:", err);
                setError(err.message);
                setStatus("error");
                setNotes([]);
            }
        })();
    }, [frontendUserId]);

    async function createNote(payload) {
        console.log("1. Creating note, payload:", payload); // Debug
        console.log("2. frontendUserId:", frontendUserId); // Debug
        
        const fullPayload = {
            ...payload,
            userId: frontendUserId || "demo-abc-123"
        };
        
        console.log("3. fullPayload:", fullPayload); // Debug
        
        try {
            const created = await NotesAPI.create(fullPayload);
            console.log("4. Created successfully:", created); // Debug
            setNotes(prev => [created, ...prev]);
        } catch (err) {
            console.error("5. Create error:", err.response?.data || err.message);
            throw err;
        }
    }

    async function saveNote(id, payload) {
        const updated = await NotesAPI.update(id, payload);
        setNotes(prev => prev.map(n => n._id === id ? updated : n));
    }

    async function deleteNote(id) {
        await NotesAPI.remove(id);
        setNotes(prev => prev.filter(n => n._id !== id));
    }

    return (
        <div className="mx-auto max-w-5xl p-4 space-y-4">
            <h2 className="text-xl font-bold">Your Notes</h2>
            <NewNoteDialog onCreate={createNote} />

            {status === "loading" && <p>Loading notes...</p>}
            {status === "error" && <p className="text-red-600">Error: {error}</p>}
            {status === "success" && notes.length === 0 && <p>No notes found. Create your first note!</p>}

            <div className="grid gap-3">
                {notes?.map(n => (
                    <NoteCard 
                        key={n._id} 
                        note={n} 
                        onSave={saveNote} 
                        onDelete={deleteNote} 
                    />
                ))}
            </div>
        </div>
    );
}