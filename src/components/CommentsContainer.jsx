import React from "react";

const commentsData = [
  {
    name: "Uttham Naresh",
    text: "This is Uttham Naresh Full Stack Expert",
  },
  {
    name: "Uttham Naresh",
    text: "This is Uttham Naresh Full Stack Expert",
    replies: [
      {
        name: "Uttham Naresh",
        text: "This is Uttham Naresh Full Stack Expert",
        // ✅ fixed typo: resplies → replies
        replies: [
          {
            name: "Uttham Naresh",
            text: "This is Uttham Naresh Full Stack Expert",
            replies: [
              {
                name: "Uttham Naresh",
                text: "This is Uttham Naresh Full Stack Expert",
              },
            ],
          },
        ],
      },
      {
        name: "Uttham Naresh",
        text: "This is Uttham Naresh Full Stack Expert",
      },
    ],
  },
  {
    name: "Uttham Naresh",
    text: "This is Uttham Naresh Full Stack Expert",
  },
  {
    name: "Uttham Naresh",
    text: "This is Uttham Naresh Full Stack Expert",
  },
  {
    name: "Uttham Naresh",
    text: "This is Uttham Naresh Full Stack Expert",
  },
];

const Comment = ({ data }) => {
  const { name, text } = data;
  return (
    <div className="flex items-start gap-3 my-3 p-2 bg-gray-100 rounded-lg shadow-sm">
      <img
        className="w-12 h-12 rounded-full"
        alt="user"
        src="https://tse4.mm.bing.net/th/id/OIP.jixXH_Els1MXBRmKFdMQPAHaHa?pid=Api&P=0&h=180"
      />
      <div>
        <p className="font-bold">{name}</p>
        <p>{text}</p>
      </div>
    </div>
  );
};

// Recursive CommentList
const CommentsList = ({ comments }) => {
  return comments.map((comment, index) => (
    <div key={index}>
      <Comment data={comment} />
      {/* Render replies recursively with indentation */}
      {comment.replies && (
        <div className="pl-10 border-l ml-5">
          <CommentsList comments={comment.replies} />
        </div>
      )}
    </div>
  ));
};

const CommentsContainer = () => {
  return (
    <div className="m-5 p-2">
      <h1 className="text-2xl font-bold mb-4">Comments:</h1>
      <CommentsList comments={commentsData} />
    </div>
  );
};

export default CommentsContainer;
