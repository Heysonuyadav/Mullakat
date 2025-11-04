import { getChatHistory } from "../dao/message.dao.js";

export async function getChatHistoryController(req, res) {
  try {
    const { user1, user2 } = req.params;
    const limit = parseInt(req.query.limit) || 20;
    const skip = parseInt(req.query.skip) || 0;

    if (!user1 || !user2) {
      return res.status(400).json({ message: "Both user IDs are required" });
    }

    const chatHistory = await getChatHistory(user1, user2, limit, skip);

    res.status(200).json({
      message: "Chat history fetched successfully",
      chatHistory,
    });
  } catch (error) {
    console.error("Error fetching chat history:", error);
    res.status(500).json({
      message: "Failed to fetch chat history",
      error: error.message,
    });
  }
}
