import List "mo:core/List";

actor {

  // --- Types ---

  public type FeedbackEntry = {
    id : Nat;
    date : Text;
    starRating : Nat;
    npsScore : Nat;
    category : Text;
    comment : Text;
    contactOk : Bool;
  };

  // --- State ---

  let entries = List.empty<FeedbackEntry>();
  let state = { var nextId : Nat = 1 };

  // --- Public API ---

  /// Submit new feedback. Returns the auto-assigned id.
  public func submitFeedback(
    starRating : Nat,
    npsScore : Nat,
    category : Text,
    comment : Text,
    contactOk : Bool,
    date : Text,
  ) : async Nat {
    let id = state.nextId;
    entries.add({
      id;
      date;
      starRating;
      npsScore;
      category;
      comment;
      contactOk;
    });
    state.nextId += 1;
    id;
  };

  /// Return all feedback entries, most recent first.
  public query func getAllFeedback() : async [FeedbackEntry] {
    let arr = entries.toArray();
    arr.reverse();
  };

};
