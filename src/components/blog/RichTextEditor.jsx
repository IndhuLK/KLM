import React, { useRef, useMemo } from "react";
import JoditEditor from "jodit-react";

export function RichTextEditor({ value, onChange, placeholder }) {
    const editor = useRef(null);

    const config = useMemo(
        () => ({
            readonly: false,
            placeholder: placeholder || "Start typing...",
            height: 400,
            buttons: [
                "bold", "italic", "underline", "strikethrough", "|",
                "ul", "ol", "|",
                "outdent", "indent", "|",
                "font", "fontsize", "brush", "paragraph", "|",
                "image", "table", "link", "|",
                "align", "undo", "redo", "|",
                "hr", "eraser", "copyformat", "|",
                "symbol", "fullsize", "print", "about"
            ],
            uploader: {
                insertImageAsBase64URI: true
            },
            removeButtons: ["source"]
        }),
        [placeholder]
    );

    return (
        <JoditEditor
            ref={editor}
            value={value}
            config={config}
            tabIndex={1}
            onBlur={(newContent) => onChange(newContent)}
            onChange={() => { }}
        />
    );
}
