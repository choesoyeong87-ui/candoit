import { useState } from "react";
import "./App.css";


function App() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "첫 번째 글",
      content: "게시판 내용입니다.",
      date: "2026-02-18"
    }
  ]);

  const [selectedPost, setSelectedPost] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(null);

  const [isWriting, setIsWriting] = useState(false);
  const [newPost, setNewPost] = useState({
    title: "",
    content: ""
  });

  // 글 보기
  const handleView = (post) => {
    setSelectedPost(post);
  };

  // 글 추가
  const handleAddPost = () => {
    if (!newPost.title || !newPost.content) {
      alert("제목과 내용을 입력하세요!");
      return;
    }

    const post = {
      id: posts.length > 0 ? posts[0].id + 1 : 1,
      title: newPost.title,
      content: newPost.content,
      date: new Date().toISOString().slice(0, 10)
    };

    setPosts([post, ...posts]);
    setNewPost({ title: "", content: "" });
    setIsWriting(false);
  };

  // 삭제
  const deletePost = (id) => {
    const confirmDelete = window.confirm("정말 삭제하시겠습니까?");
    if (!confirmDelete) return;

    const filtered = posts.filter((post) => post.id !== id);
    setPosts(filtered);
    setSelectedPost(null);
  };

  // 수정 저장
  const updatePost = (updatedPost) => {
    const updatedPosts = posts.map((post) =>
      post.id === updatedPost.id ? updatedPost : post
    );

    setPosts(updatedPosts);
    setSelectedPost(updatedPost);
    setIsEditing(false);
  };

  return (
    <div style={{ width: "800px", margin: "0 auto" }}>
      <h1>📌 게시판</h1>

      <button onClick={() => setIsWriting(true)}>✏️ 글쓰기</button>

      <br /><br />

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>번호</th>
            <th>제목</th>
            <th>작성일</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td
                style={{ cursor: "pointer", color: "blue" }}
                onClick={() => handleView(post)}
              >
                {post.title}
              </td>
              <td>{post.date}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 글 작성 */}
      {isWriting && (
        <div style={{ marginTop: "20px" }}>
          <h2>📝 글 작성</h2>

          <input
            placeholder="제목 입력"
            value={newPost.title}
            onChange={(e) =>
              setNewPost({ ...newPost, title: e.target.value })
            }
          />

          <br /><br />

          <textarea
            rows="5"
            cols="50"
            placeholder="내용 입력"
            value={newPost.content}
            onChange={(e) =>
              setNewPost({ ...newPost, content: e.target.value })
            }
          />

          <br /><br />

          <button onClick={handleAddPost}>작성 완료</button>
          <button
            onClick={() => setIsWriting(false)}
            style={{ marginLeft: "10px" }}
          >
            취소
          </button>
        </div>
      )}

      {/* 상세보기 */}
      {selectedPost && !isEditing && (
        <div style={{ marginTop: "20px" }}>
          <h2>{selectedPost.title}</h2>
          <p>{selectedPost.content}</p>

          <button
            onClick={() => {
              setIsEditing(true);
              setEditData(selectedPost);
            }}
          >
            수정
          </button>

          <button
            onClick={() => deletePost(selectedPost.id)}
            style={{ marginLeft: "10px" }}
          >
            삭제
          </button>
        </div>
      )}

      {/* 수정 모드 */}
      {isEditing && editData && (
        <div style={{ marginTop: "20px" }}>
          <h2>✏️ 글 수정</h2>

          <input
            value={editData.title}
            onChange={(e) =>
              setEditData({ ...editData, title: e.target.value })
            }
          />

          <br /><br />

          <textarea
            rows="5"
            cols="50"
            value={editData.content}
            onChange={(e) =>
              setEditData({ ...editData, content: e.target.value })
            }
          />

          <br /><br />

          <button onClick={() => updatePost(editData)}>저장</button>
          <button
            onClick={() => setIsEditing(false)}
            style={{ marginLeft: "10px" }}
          >
            취소
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
