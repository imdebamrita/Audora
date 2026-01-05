"use client";

import { useState, useEffect } from "react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Settings } from "lucide-react";
import { updateApiKey, getApiKey } from "@/lib/actions/user/api-key";
import { toast } from "sonner";

export function ApiKeyModal() {
    const [open, setOpen] = useState(false);
    const [apiKey, setApiKey] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (open) {
            fetchApiKey();
        }
    }, [open]);

    // Check for API key on mount to prompt user if missing
    useEffect(() => {
        const checkKey = async () => {
            const result = await getApiKey();
            if (result.success && !result.apiKey) {
                setOpen(true); // Auto-open if no key is set
            }
        };
        checkKey();
    }, []);

    const fetchApiKey = async () => {
        const result = await getApiKey();
        if (result.success && result.apiKey) {
            setApiKey(result.apiKey);
        }
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            const result = await updateApiKey(apiKey);
            if (result.success) {
                toast.success("API Key saved successfully");
                setOpen(false);
            } else {
                toast.error(result.error || "Failed to save API Key");
            }
        } catch (error) {
            toast.error("An error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                    <Settings className="h-4 w-4" />
                    <span className="sr-only">Settings</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Settings</DialogTitle>
                    <DialogDescription>
                        Configure your Google Gemini API Key to generate lectures.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="apiKey" className="text-right">
                            API Key
                        </Label>
                        <Input
                            id="apiKey"
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            className="col-span-3"
                            placeholder="AIzaSy..."
                            type="password"
                        />
                    </div>
                    <div className="text-xs text-muted-foreground text-center">
                        Get your key from{" "}
                        <a
                            href="https://aistudio.google.com/app/apikey"
                            target="_blank"
                            rel="noreferrer"
                            className="underline text-primary"
                        >
                            Google AI Studio
                        </a>
                    </div>
                </div>
                <DialogFooter>
                    <Button type="submit" onClick={handleSave} disabled={loading}>
                        {loading ? "Saving..." : "Save changes"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
