import React, { useState } from 'react';
// Verify this import is capitalized exactly like the filename
import PostForm from './PostForm.jsx'; 

const Thread = ({ post, onReply }) => {
  const [showReply, setShowReply] = useState(false);

  return (
    <div style={{ marginLeft: '20px', borderLeft: '1px solid #ddd', padding: '10px' }}>
      <strong>{post.author}</strong>: {post.content}
      <button onClick={() => setShowReply(!showReply)} style={{ marginLeft: '10px' }}>
        Reply
      </button>

      {showReply && (
        <PostForm 
          submitLabel="Post" 
          onSubmit={(txt) => { onReply(post.id, txt); setShowReply(false); }} 
        />
      )}

      {post.replies && post.replies.map(r => (
        <Thread key={r.id} post={r} onReply={onReply} />
      ))}
    </div>
  );
};

export default Thread;