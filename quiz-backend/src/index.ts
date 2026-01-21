import express from "express";
import cors from "cors";
import quizRouter from "./quizzesApp/quizRouter";

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.use("/quizzes", quizRouter);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
	console.log(`Server running on port http://localhost:${PORT}`);
});
