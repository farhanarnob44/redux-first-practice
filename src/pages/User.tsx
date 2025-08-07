// import { AddUserModal } from "@/components/module/users/AddUserModal";
// import UserCard from "@/components/module/users/UserCard";
// import { selectUsers } from "@/redux/features/User/userSlice";
// import { useAppSelector } from "@/redux/hook";

// export default function User() {


//     const users = useAppSelector(selectUsers)


//   return (

    
//     <div>
//       <div>

//         <h1>This is user </h1>
//         <div className="mx-auto mx-w-7xl px-5 mt-20 ">
//           <div className="flex justify-end items-center gap-5">
//             <h1 className="mr-auto">Tasks</h1>
//             {/* <Tabs defaultValue="all">
//               <TabsList className="grid w-full grid-cols-4">
//                 <TabsTrigger
//                   onClick={() => dispatch(updateFilter("all"))}
//                   value="all"
//                 >
//                   All
//                 </TabsTrigger>
//                 <TabsTrigger
//                   onClick={() => dispatch(updateFilter("low"))}
//                   value="low"
//                 >
//                   Low
//                 </TabsTrigger>
//                 <TabsTrigger
//                   onClick={() => dispatch(updateFilter("medium"))}
//                   value="medium"
//                 >
//                   Medium
//                 </TabsTrigger>
//                 <TabsTrigger
//                   onClick={() => dispatch(updateFilter("high"))}
//                   value="high"
//                 >
//                   High
//                 </TabsTrigger>
//               </TabsList>
//             </Tabs> */}
//             <AddUserModal></AddUserModal>
//           </div>
//           <div className="grid grid-cols-3 mx-auto gap-7 space-y-5 mt-5">
//             {users.map((user) => (
//               <UserCard user={user} key={user.id}></UserCard>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
