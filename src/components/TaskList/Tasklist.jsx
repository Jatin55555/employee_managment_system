import React from "react";
import AcceptTask from "./AcceptTask";
import NewTask from "./NewTask";
import FailedTask from "./FailedTask";
import CompleteTask from "./CompleteTask";

const Tasklist = ({ data }) => {
  // console.log(data)
  return (
    <div
      id="tasklist"
      className="flex overflow-x-auto items-center gap-4 flex-nowrap  p-2 h-[50%] py-5 w-full  mt-10 "
    >
      {data.tasks.map((elem, idx) => {
        if (elem.active) {
          return <AcceptTask key={idx} data={elem}/>;
        }
        if (elem.newTask) {
          return <NewTask key={idx} data={elem} />;
        }
        if (elem.completed) {
          return <CompleteTask key={idx} data={elem}/>;
        }
        if (elem.failed) {
          return <FailedTask key={idx} data={elem}/>;
        }
      })}
    </div>
  );
};

export default Tasklist;
