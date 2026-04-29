import { Routes,Route } from 'react-router-dom'

import {Home} from '../pages/Home'
import {Dashboard} from '../pages/Dashboard'
import {Users} from '../pages/Users'
import { AllEvents } from '../pages/AllEvents'
import { CreateEvents } from '../pages/CreateEvents'
import {Reports} from '../pages/Reports'
import { Gallery } from '../pages/Gallery'



export const Approutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />}>
        <Route index element={<Dashboard />} />
        <Route path="allevents" element={<AllEvents />} />
        <Route path="users" element={<Users />} />
        <Route path='createEvent' element={<CreateEvents/>} />
        <Route path='reports' element={<Reports/>} />
        <Route path='gallery' element={<Gallery />}/>
      </Route>
    </Routes>
  );
};
