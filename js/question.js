import{
  validateQuestionText,
  validateOptions,
  validateAnswer,
} from "./validate.js";

export default class Question {
  constructor({ id, category, text, options, answer }) {
    const textError = validateQuestionText(text);
    if (textError) {
      throw new Error(textError);
    }

    const optionsError = validateOptions(options);
    if (optionsError) {
      throw new Error(optionsError);
    }

    const answerError = validateAnswer(answer);
    if (answerError) {
      throw new Error(answerError);
    }

    if (typeof category !== "string" || category.trim().length === 0) {
      throw new Error("Category is required.");
    }

    this.id = id;
    this.category = category.trim();
    this.text = text.trim();
    this.options = options.map((opt) => opt.trim());
    this.answer = answer.trim();
  }

  isCorrect(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.options.length) {
      return false;
    }
    return this.options[index].toLowerCase() === this.answer.toLowerCase();
  }

  toJSON() {
    return {
      id: this.id,
      category: this.category,
      text: this.text,
      options: [...this.options],
      answer: this.answer,
    };
  }

  static fromJson(data) {
    if (!data || typeof data !== "object") {
      throw new Error("Invalid question data.");
    }
    return new Question(data);
  }
}