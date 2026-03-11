export interface OptionVote {
  // Change these to match the JSON exactly
  optionText: string; 
  voteCount: number;
}

export interface Poll {
  id?: number;
  question: string;
  options: OptionVote[];
}