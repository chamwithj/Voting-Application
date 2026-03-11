import { Component, OnInit } from '@angular/core';
import { PollService } from '../PollService';
import { Poll } from '../poll.models';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-poll',
  standalone: true,
  templateUrl: './PollComponent.html',
  styleUrls: ['./PollComponent.css'],
  imports: [CommonModule, FormsModule]
})
export class PollComponent implements OnInit {

  newPoll: Poll = {
    question: '',
    options: [
      { optionText: '', voteCount: 0 },
      { optionText: '', voteCount: 0 }
    ]
  };

  polls: Poll[] = [];

  constructor(private pollService: PollService) {}

  ngOnInit(): void {
    this.loadPolls();
  }

  loadPolls() {
    this.pollService.getPolls().subscribe({
      next: (data) => {
        console.log("Data arrived:", data);
        this.polls = [...data];
      },
      error: (err) => console.error("API Error:", err)
    });
  }


  addOption(){
    this.newPoll.options.push({ optionText: '', voteCount: 0 })
  }

 createPoll(){
  console.log("Button clicked");
  this.pollService.createPoll(this.newPoll).subscribe({
    next:(createPoll) =>{
      console.log("Poll created", createPoll);
      this.polls.push(createPoll);
      this.restPoll();
    },
    error: (error) =>{
      console.error("Error fetching polls", error);
    }
  });
}

  restPoll() {
    this.newPoll = {
      id: 0,
      question: '',
      options: [
        { optionText: '', voteCount: 0 },
        { optionText: '', voteCount: 0 }
      ]
    };
  }

 vote(pollId: number, optionIndex: number) {
    this.pollService.vote(pollId, optionIndex).subscribe({
      next: () => {
        const poll = this.polls.find(p => p.id === pollId);
        if (poll) {
          poll.options[optionIndex].voteCount++;
        }
      },
      error: (error) => {
        console.error("Error voting on a poll: ", error);
      }
    });
  }

  trackByIndex(index: number): number {
    return index;
  }

}