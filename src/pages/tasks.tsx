import { AddTaskModal } from "@/components/module/tasks/AddTaskModal";
import TaskCard from "@/components/module/tasks/TaskCard";
// import TaskCard from "@/components/module/tasks/TaskCard";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { selectTasks, updateFilter } from "@/redux/features/Task/taskSLice";
// import { useAppDispatch, useAppSelector } from "@/redux/hook";
import { useGetTasksQuery } from "@/redux/features/api/baseApi";
import type { ITask } from "@/types";
export default function Tasks() {



  // old codes are here

  // const tasks = useAppSelector(selectTasks);
  // const dispatch = useAppDispatch();
  // console.log(tasks);

  // new concept starts from here

  const { data, isLoading } = useGetTasksQuery(undefined);

  if(isLoading){
    return <p>Loading...</p>
  }

  return (
    <div>
      <h1>This is tasks component</h1>
      <div className="mx-auto mx-w-7xl px-5 mt-20 ">
        <div className="flex justify-end items-center gap-5">
          <h1 className="mr-auto">Tasks</h1>
          <Tabs defaultValue="all">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger
                value="all"
              >
                All
              </TabsTrigger>
              <TabsTrigger

                value="low"
              >
                Low
              </TabsTrigger>
              <TabsTrigger

                value="medium"
              >
                Medium
              </TabsTrigger>
              <TabsTrigger

                value="high"
              >
                High
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <AddTaskModal></AddTaskModal>
        </div>
        <div className="space-y-5 mt-5">
          {!isLoading && data.tasks.map((task : ITask) => (
            <TaskCard task={task} key={task.id}></TaskCard>
          ))}
        </div>
      </div>
    </div>
  );
}
