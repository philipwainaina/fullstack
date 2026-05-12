import * as Dialog from "@radix-ui/react-dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useState } from "react";

export function NewNoteDialog({ onCreate }) {
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState({ title: "", content: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function submit(e) {
        e.preventDefault();
        setError("");
        
        if (!form.title.trim()) {
            setError("Title is required");
            return;
        }

        setLoading(true);
        console.log("Submitting form:", form); // Debug
        
        try {
            await onCreate(form);
            console.log("Note created successfully!"); // Debug
            setForm({ title: "", content: "" });
            setOpen(false);
        } catch (err) {
            console.error("Submit error:", err);
            setError(err.response?.data?.message || err.message || "Failed to create note");
        } finally {
            setLoading(false);
        }
    }

    return (
        <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
                <Button>New Note</Button>
            </Dialog.Trigger>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/50" />
                <Dialog.Content className="fixed top-1/2 left-1/2 w-[95vw] max-w-md -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-lg shadow-lg">
                    <Dialog.Title className="text-lg font-semibold mb-4">Create New Note</Dialog.Title>
                    
                    {error && <p className="text-red-600 mb-3 text-sm">{error}</p>}
                    
                    <form onSubmit={submit} className="space-y-3">
                        <Input 
                            placeholder="Title" 
                            value={form.title} 
                            onChange={(e) => setForm({ ...form, title: e.target.value })} 
                        />
                        <Textarea 
                            placeholder="Content" 
                            rows={6} 
                            value={form.content} 
                            onChange={(e) => setForm({ ...form, content: e.target.value })} 
                        />

                        <div className="flex gap-2">
                            <Button 
                                type="submit" 
                                className="bg-green-600 hover:bg-green-700"
                                disabled={loading}
                            >
                                {loading ? "Creating..." : "Create"}
                            </Button>
                            <Button 
                                type="button" 
                                className="bg-gray-600 hover:bg-gray-700" 
                                onClick={() => setOpen(false)}
                            >
                                Cancel
                            </Button>
                        </div>
                    </form>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}