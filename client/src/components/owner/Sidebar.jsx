import React from 'react'
import toast from 'react-hot-toast';
import { useLocation } from 'react-router-dom';
import { ownerMenuLinks } from '../../assets/assets';

const Sidebar = () => {

    const {user, axios, fetchUser} =  useAppContext;
    const location = useLocation()
    const[image, setImage] = useState('')

    const updateImage = async ()=> {
       try{
        const formData = new FormData()
        formData.append('image', image)
        const {data} = await axios.post('/api/owner/update-image', formData)
        if(data.success){
            fetchUser()
            toast.success(data.message)
            setImage('')
        }
        else{
            toast.error(data.message)
        }
       }
       catch (error){
        toast.error(error.message)

       }
    }
  return (
    <div>
      
    </div>
  )
}
{image && (
    <button className='absolute top-0 right-0 flex p-2 gap-1 bg-primary/10 text-primary cursor-pointer'>Save <iimg src={assets.check_icon} width={13} alt="" onClick = {updateImage}/></button>

)}
<p className='mt-2 text-base max-md:hidden'>{user?.name}</p>

<div className='w-full'>
    {
        ownerMenuLinks.map((link, index)=>(
            <Navlink key={index} to={link.path} className={`relative flex items-center gap-2 w-full py-3 pl-4 first:mt-6 ${link.path === 'text-gray-600'}`}
        ))
    }
</div>
export default Sidebar
