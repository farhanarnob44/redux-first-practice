// import { Button } from "@/components/ui/button";

// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,

// } from "@/components/ui/form";

// import { Textarea } from "@/components/ui/textarea";

// import { addUser } from "@/redux/features/User/userSlice";
// import { useAppDispatch } from "@/redux/hook";

// import { useForm } from "react-hook-form";

// export function AddUserModal() {
//   const form = useForm();

//   const dispatch = useAppDispatch();

//   const onSubmit = (data: any) => {
//     console.log(data);
//     dispatch(addUser(data))
//   };

//   return (
//     <Dialog>
//       <form>
//         <DialogTrigger asChild>
//           <Button variant="outline">Add new user</Button>
//         </DialogTrigger>
//         <DialogContent className="sm:max-w-[425px]">
//           <DialogDescription>Fill up this form to add task </DialogDescription>
//           <DialogHeader>
//             <DialogTitle>User</DialogTitle>
//           </DialogHeader>
//           <Form {...form}>
//             <form onSubmit={form.handleSubmit(onSubmit)}>
//               <FormField
//                 control={form.control}
//                 name="name"
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Name:</FormLabel>
//                     <FormControl>
//                       <Textarea
//                         className="mb-5 "
//                         {...field}
//                         value={field.value || ""}
//                       ></Textarea>
//                     </FormControl>
//                   </FormItem>
//                 )}
//               />

//               <DialogFooter >
//                 <Button className="mt-5" type="submit">Save changes</Button>
//               </DialogFooter>
//             </form>
//           </Form>
//         </DialogContent>
//       </form>
//     </Dialog>
//   );
// }
