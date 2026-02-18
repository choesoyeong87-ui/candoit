import { useState } from "react";

function BoardForm({ addPost }) {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title || !content) return;

        addPost(title, content);
        setTitle("");
        setContent("");
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
            <input
                type="text"
                placeholder="제목 입력"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <br />
            <textarea
                placeholder="내용 입력"
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />
            <br />
            <button type="submit">작성</button>
        </form>
    );
}

export default BoardForm;