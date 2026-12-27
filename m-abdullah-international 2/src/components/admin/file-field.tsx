import { Loader2, Upload } from "lucide-react";
import { useEffect, useState } from "react";

import { useEditable } from "@/components/admin/access";
import {
  adminPictureWords,
  adminSavePictureWords,
  adminUploadFile,
} from "@/api/admin";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

/** Upload a poster or paste its link. The words in it are read automatically. */
export function FileField({
  id,
  folder,
  value,
  onChange,
}: {
  id: string;
  folder: "posters" | "attachments";
  value: string;
  onChange: (url: string) => void;
}) {
  const editable = useEditable();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function upload(file: File | undefined) {
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setMessage("Choose a file up to 4 MB.");
      return;
    }
    const form = new FormData();
    form.set("file", file);
    form.set("folder", folder);
    setBusy(true);
    setMessage("Uploading and reading the words in it.");
    try {
      const result = await adminUploadFile({ data: form });
      if (result.ok) {
        onChange(result.url);
        setMessage("Uploaded. Save this form to publish it.");
      } else setMessage(result.message);
    } catch {
      setMessage("The upload did not finish. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (!editable)
    return value ? (
      <a
        href={value}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4"
      >
        Open the file
      </a>
    ) : (
      <p className="text-sm text-muted-foreground">None</p>
    );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold text-primary focus-within:ring-2 focus-within:ring-ring hover:border-primary">
          {busy ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Upload className="size-4" />
          )}
          Upload a picture or PDF
          <input
            type="file"
            className="sr-only"
            accept="image/jpeg,image/png,image/webp,application/pdf"
            disabled={busy}
            onChange={(event) => {
              void upload(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
        </label>
        {message && (
          <p role="status" className="text-xs text-muted-foreground">
            {message}
          </p>
        )}
      </div>
      <Input
        id={id}
        value={value}
        placeholder="or paste a link starting with https://"
        onChange={(event) => onChange(event.target.value)}
      />
      {value.startsWith("https://") && !busy && (
        <PictureWordsEditor key={value} url={value} />
      )}
    </div>
  );
}

/** Shows staff what was read from a picture, so a wrong figure can be fixed. */
export function PictureWordsEditor({ url }: { url: string }) {
  const editable = useEditable();
  const [words, setWords] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const id = "words-" + url.slice(-24).replace(/\W/g, "");

  useEffect(() => {
    let open = true;
    adminPictureWords({ data: { url } }).then(
      (found) => open && setWords(found),
      () => undefined,
    );
    return () => {
      open = false;
    };
  }, [url]);

  if (words === null) return null;
  return (
    <div className="rounded-xl bg-secondary p-4">
      <Label htmlFor={id}>Words in this picture</Label>
      <p className="mt-1 text-xs text-muted-foreground">
        Read automatically and translated for visitors. Compare pay, dates and
        phone numbers with the picture and correct anything wrong. Keep one line
        for each line, so every translation lands in the right place.
      </p>
      <Textarea
        id={id}
        rows={words.length > 200 ? 8 : 3}
        className="mt-2 bg-card"
        dir="auto"
        value={words}
        onChange={(event) => {
          setWords(event.target.value);
          setMessage("");
        }}
      />
      {editable && (
        <div className="mt-2 flex items-center gap-3">
          <button
            type="button"
            className="min-h-11 text-sm font-semibold text-primary hover:underline"
            onClick={() => {
              setMessage("Saving…");
              void adminSavePictureWords({ data: { url, words } }).then(
                (result) => setMessage(result.ok ? "Saved." : result.message),
                () => setMessage("That could not be saved. Please try again."),
              );
            }}
          >
            Save these words
          </button>
          <span role="status" className="text-xs text-muted-foreground">
            {message}
          </span>
        </div>
      )}
    </div>
  );
}
