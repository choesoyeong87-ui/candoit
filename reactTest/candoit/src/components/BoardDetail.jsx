import { useState } from "react";

function BoardDetail({ post, deletePost, updatePost, goBack }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(post.title);
    const [editContent, setEditContent] = useState(post.content);

    const handleUpdate = () => {
        updatePost(post.id, editTitle, editContent);
        setIsEditing(false);
    };

    return (
        <div>
            {isEditing ? (
                <>
                    <input
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                    />
                    <br />
                    <textarea
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                    />
                    <br />
                    <button onClick={handleUpdate}>수정 완료</button>
                </>
            ) : (
                <>
                    <h2>{post.title}</h2>
                    <p>{post.date}</p>
                    <p>{post.content}</p>

                    <button onClick={() => setIsEditing(true)}>수정</button>
                    <button onClick={() => deletePost(post.id)}>삭제</button>
                    <button onClick={goBack}>목록으로</button>
                </>
            )}
        </div>
    );
}

export default BoardDetail;