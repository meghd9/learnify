import React, { useEffect, useMemo, useState } from "react";
import Button from "../../components/Button/Button";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import RadioButtonUncheckedRoundedIcon from "@mui/icons-material/RadioButtonUncheckedRounded";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import "./style.css";

const levelOptions = ["Foundation", "Beginner", "Intermediate", "Advanced"];
const deadlineOptions = [1, 2, 3, 4, 5];

const formatDeadline = (deadline) => {
  const weeks = Number(deadline);

  if (!weeks) {
    return "No deadline";
  }

  return `${weeks} week${weeks === 1 ? "" : "s"}`;
};

const SetGoal = () => {
  const [goals, setGoals] = useState(() => {
    const storedGoals = localStorage.getItem("goals");
    return storedGoals ? JSON.parse(storedGoals) : [];
  });
  const [newGoal, setNewGoal] = useState("");
  const [deadline, setDeadline] = useState("");
  const [level, setLevel] = useState("");
  const [editingGoalIndex, setEditingGoalIndex] = useState(null);
  const [editingGoalText, setEditingGoalText] = useState("");
  const [editingGoalDeadline, setEditingGoalDeadline] = useState("");
  const [editingGoalLevel, setEditingGoalLevel] = useState("");

  const completedGoals = useMemo(
    () => goals.filter((goal) => Number(goal.progress) >= 100).length,
    [goals]
  );
  const completionRate = goals.length
    ? Math.round((completedGoals / goals.length) * 100)
    : 0;

  useEffect(() => {
    localStorage.setItem("goals", JSON.stringify(goals));
  }, [goals]);

  const resetForm = () => {
    setNewGoal("");
    setDeadline("");
    setLevel("");
  };

  const saveGoal = () => {
    if (!newGoal.trim()) {
      return;
    }

    setGoals((currentGoals) => [
      ...currentGoals,
      {
        id: Date.now(),
        text: newGoal.trim(),
        progress: 0,
        deadline: deadline || null,
        level: level || null,
      },
    ]);
    resetForm();
  };

  const deleteGoal = (index) => {
    setGoals((currentGoals) => currentGoals.filter((_, goalIndex) => goalIndex !== index));

    if (editingGoalIndex === index) {
      cancelEdit();
    } else if (editingGoalIndex !== null && editingGoalIndex > index) {
      setEditingGoalIndex((currentIndex) => currentIndex - 1);
    }
  };

  const editGoal = (index) => {
    const goal = goals[index];
    setEditingGoalIndex(index);
    setEditingGoalText(goal.text);
    setEditingGoalDeadline(goal.deadline || "");
    setEditingGoalLevel(goal.level || "");
  };

  const cancelEdit = () => {
    setEditingGoalIndex(null);
    setEditingGoalText("");
    setEditingGoalDeadline("");
    setEditingGoalLevel("");
  };

  const saveEditedGoal = (index) => {
    if (!editingGoalText.trim()) {
      return;
    }

    setGoals((currentGoals) =>
      currentGoals.map((goal, goalIndex) =>
        goalIndex === index
          ? {
              ...goal,
              text: editingGoalText.trim(),
              deadline: editingGoalDeadline || null,
              level: editingGoalLevel || null,
            }
          : goal
      )
    );
    cancelEdit();
  };

  const toggleGoalStatus = (index) => {
    setGoals((currentGoals) =>
      currentGoals.map((goal, goalIndex) =>
        goalIndex === index
          ? {
              ...goal,
              progress: Number(goal.progress) >= 100 ? 0 : 100,
            }
          : goal
      )
    );
  };

  return (
    <div className="set-goal-page">
      <section className="goal-hero">
        <div className="goal-hero-copy">
          <h1>Plan your learning sprint</h1>
          <p>
            Turn the machine learning path into focused milestones you can
            finish, adjust, and keep visible while you study.
          </p>
        </div>
      </section>

      <div className="goal-workspace">
        <section className="goal-composer" aria-labelledby="create-goal-title">
          <div className="goal-section-heading">
            <h2 id="create-goal-title">Create a goal</h2>
            <p>Keep the milestone concrete, choose the level, and set a short deadline.</p>
          </div>

          <div className="goal-form-grid">
            <label className="goal-field goal-field-wide">
              <span>Goal</span>
              <input
                type="text"
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                placeholder="Finish neural networks lesson"
              />
            </label>

            <label className="goal-field">
              <span>Level</span>
              <select value={level} onChange={(e) => setLevel(e.target.value)}>
                <option value="">Choose level</option>
                {levelOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="goal-field">
              <span>Deadline</span>
              <select value={deadline} onChange={(e) => setDeadline(e.target.value)}>
                <option value="">Choose deadline</option>
                {deadlineOptions.map((week) => (
                  <option key={week} value={week}>
                    {formatDeadline(week)}
                  </option>
                ))}
              </select>
            </label>

            <Button
              type="button"
              text="Add goal"
              onClick={saveGoal}
              disabled={!newGoal.trim()}
              icon={AddRoundedIcon}
            />
          </div>
        </section>

        <section className="goals-board" aria-labelledby="goals-board-title">
          <div className="goal-board-header">
            <div className="goal-section-heading">
              <h2 id="goals-board-title">Your goals</h2>
              <p>
                {goals.length > 0
                  ? "Check off finished milestones or revise the next step."
                  : "Add your first milestone to start building momentum."}
              </p>
            </div>
            <div className="goal-completion-meter" aria-label={`${completionRate}% complete`}>
              <strong>{completionRate}%</strong>
              <span>complete</span>
            </div>
          </div>

          <ul className="goals-list">
            {goals.length === 0 ? (
              <li className="goal-empty">
                <h3>No goals yet</h3>
                <p>
                  Add one focused milestone, then use this board to keep your next
                  learning step visible.
                </p>
              </li>
            ) : (
              goals.map((goal, index) => {
                const isComplete = Number(goal.progress) >= 100;

                return (
                  <li
                    key={goal.id || index}
                    className={`goal-card${isComplete ? " is-complete" : ""}`}
                  >
                    {editingGoalIndex === index ? (
                      <div className="goal-edit">
                        <div className="goal-edit-fields">
                          <label className="goal-field goal-field-wide">
                            <span>Goal</span>
                            <input
                              type="text"
                              value={editingGoalText}
                              onChange={(e) => setEditingGoalText(e.target.value)}
                              placeholder="Enter a learning goal"
                            />
                          </label>

                          <label className="goal-field">
                            <span>Level</span>
                            <select
                              value={editingGoalLevel}
                              onChange={(e) => setEditingGoalLevel(e.target.value)}
                            >
                              <option value="">Choose level</option>
                              {levelOptions.map((option) => (
                                <option key={option} value={option}>
                                  {option}
                                </option>
                              ))}
                            </select>
                          </label>

                          <label className="goal-field">
                            <span>Deadline</span>
                            <select
                              value={editingGoalDeadline}
                              onChange={(e) => setEditingGoalDeadline(e.target.value)}
                            >
                              <option value="">Choose deadline</option>
                              {deadlineOptions.map((week) => (
                                <option key={week} value={week}>
                                  {formatDeadline(week)}
                                </option>
                              ))}
                            </select>
                          </label>
                        </div>

                        <div className="goal-actions">
                          <Button
                            type="button"
                            text="Save"
                            onClick={() => saveEditedGoal(index)}
                            disabled={!editingGoalText.trim()}
                            icon={SaveRoundedIcon}
                          />
                          <Button
                            type="button"
                            text="Cancel"
                            onClick={cancelEdit}
                            variant="secondary"
                            icon={CloseRoundedIcon}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="goal-view">
                        <button
                          className="goal-toggle"
                          type="button"
                          onClick={() => toggleGoalStatus(index)}
                          aria-label={isComplete ? "Mark goal active" : "Mark goal complete"}
                          title={isComplete ? "Mark active" : "Mark complete"}
                        >
                          {isComplete ? (
                            <CheckCircleRoundedIcon />
                          ) : (
                            <RadioButtonUncheckedRoundedIcon />
                          )}
                        </button>

                        <div className="goal-card-main">
                          <p className="goal-title">{goal.text}</p>
                          <div className="goal-meta">
                            {goal.level && (
                              <span className="goal-meta-item">
                                <SchoolRoundedIcon />
                                {goal.level}
                              </span>
                            )}
                            {goal.deadline && (
                              <span className="goal-meta-item">
                                <CalendarMonthRoundedIcon />
                                {formatDeadline(goal.deadline)}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="goal-icon-actions">
                          <button
                            type="button"
                            className="goal-icon-button"
                            onClick={() => editGoal(index)}
                            aria-label="Edit goal"
                            title="Edit goal"
                          >
                            <EditRoundedIcon />
                          </button>
                          <button
                            type="button"
                            className="goal-icon-button goal-icon-button-danger"
                            onClick={() => deleteGoal(index)}
                            aria-label="Delete goal"
                            title="Delete goal"
                          >
                            <DeleteRoundedIcon />
                          </button>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })
            )}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default SetGoal;
