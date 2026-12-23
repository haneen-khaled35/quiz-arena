// validate.js - pure validation functions (Lecture 9)
import { MIN_QUESTION_LENGTH } from "./config.js";

export function validateQuestionText(text){
  if (typeof text !== "string"){
    return "Question text must be a string.";
  }
}
  const trimmed = text.trim();
  if (trimmed.length ===0){
    return "Question text is required.";
  }
  if (trimmed.length < MIN_QUESTION_LENGTH){
    return'Question must be at least ${MIN_QUESTION_LENGTH} characters.';
  }
   return"";
export function validateOptions(options) {
  if ( !Array.isArray(options) || options.length <2){

    return "At least two options are reqired.";
  }const cleaned = options.map (( opt) => (typeof opt ==="string" ? opt.trim() : ""));
  if (cleaned.some((opt) => opt.length === 0)){
    return "Options must be unique.";
  }
  return "";
}
export function validateAnswer(answer, options =[]) {
 if (typeof answer !=="string" || answer.trim().length ===0){
  return "Answer is required.";
 }

  if ( Array.isArray(options) && options.length > 0){
     const normalizedOptions = options.map((opt) =>
    typeof opt === "string" ? opt.trim().toLowerCase():"" );
     if (!normalizedOptions.includes(answer.trim().toLowerCase())){
      return "Answer must match one of the options.";
     }
    }
     return"";
  }
    

  export function validatePlayerName(name) {
  if (typeof name !=="string"|| name.trim().length <2){
    return "player name must be at least 2 characters.";
  }
  return"";
 }