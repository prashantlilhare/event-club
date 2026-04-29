import { RiUserAddLine,RiLogoutBoxRLine } from "@remixicon/react"

export const Logout = () => {
  return (
    <div className='absolute z-1 right-15 top-20  ' >
        <div className='flex flex-col gap-3 p-5 bg-[#f7f7f7] text-black rounded-xl'>
        <span className="flex gap-3"> <RiUserAddLine size={20} /> Add Account</span>
        <span className="flex gap-3"> <RiLogoutBoxRLine size={20} />Logout</span>
    </div>
    </div>
  )
}
