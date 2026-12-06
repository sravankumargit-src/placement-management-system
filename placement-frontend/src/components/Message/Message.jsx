import "./Message.css";

// type = "error" or "success". With no text, it shows nothing.
const Message = ({ type, text }) => {
  if (!text) {
    return null;
  }

  return <div className={"message-box " + type}>{text}</div>;
};

export default Message;