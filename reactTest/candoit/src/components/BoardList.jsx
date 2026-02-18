import BoardItem from "./BoardItem";

function BoardList({ posts, setSelectedPost }) {
    return (
        <div>
            {posts.length === 0 ? (
                <p>게시글이 없습니다.</p>
            ) : (
                posts.map((post) => (
                    <BoardItem
                        key={post.id}
                        post={post}
                        setSelectedPost={setSelectedPost}
                    />
                ))
            )}
        </div>
    );
}

export default BoardList;