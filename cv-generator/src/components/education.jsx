import { useState } from "react";
import './component.css'

function changeEducationInfo(event, setter, data) {

switch (event.target.id){

    case 'college' :    
        setter({...data, college : event.target.value});
    break;
    case 'degree'   :
        setter({...data, degree : event.target.value});
    break;
    case 'datefrom' :
        setter({...data, datefrom : event.target.value});
    break;
    case 'dateTo'   : 
        setter({...data, dateTo : event.target.value});
    break;

    case 'city' :   
        setter({...data, city : event.target.value});
    break;
    case 'disc' :
        setter({...data, disc : event.target.value});
    break;
    default:
    break;
}
}

function EducationInfo({ userEdu, setter }) {
  return (
    <>
      

      <form id="educationQualificationDetails">
      <h2>Education Details</h2>
        <label htmlFor="college">
          
          College/University:
          <input
            type="text"
            id="college"
            value={userEdu.college}
            onChange={(e) => changeEducationInfo(e, setter, userEdu)}
          />
        </label>

        <label htmlFor="degree">
          Degree:
          <input
            type="text"
            id="degree"
            value={userEdu.degree}
            onChange={(e) => changeEducationInfo(e, setter, userEdu)}
          />
        </label>

        <label>
          Date:
          <input
            type="date"
            id="datefrom"
            value={userEdu.datefrom}
            onChange={(e) => changeEducationInfo(e, setter, userEdu)}
          />

          <input
            type="date"
            id="dateTo"
            value={userEdu.dateTo}
            onChange={(e) => changeEducationInfo(e, setter, userEdu)}
          />
        </label>

        <label htmlFor="city">
          City:
          <input
            type="text"
            id="city"
            value={userEdu.city}
            onChange={(e) => changeEducationInfo(e, setter, userEdu)}
          />
        </label>

        <label htmlFor="disc">
          Description:
          <input
            type="text"
            id="disc"
            value={userEdu.disc}
            onChange={(e) => changeEducationInfo(e, setter, userEdu)}
          />
        </label>

      </form>
    </>
  );
}



        function UserEduinfo({ userEdu }) {
        return (
            <div>
              <h2> <strong>Education Qualification</strong></h2>
              <hr className="cv-divider" />
            <h4><strong>College/University : </strong>{userEdu.college}</h4>
            <h4>
              <strong>Degree</strong> : {userEdu.degree}
              <span> </span>
              (From <strong> {userEdu.datefrom}</strong> To <strong>{userEdu.dateTo}</strong>)
            </h4>            <p><strong>City</strong> : {userEdu.city}</p>
            <p><strong>Discription</strong> : {userEdu.disc}</p>
            </div>
        );
        }


    function MainComponent()    {
        const [userEdu, setUserEdu] = useState ({

            college : '',
            degree: '',
            datefrom: '',
            dateTo: '',
            city:'',
            disc: '',
        })
        return  (
            <>
            <Sidebar/>
           <EducationInfo userEdu={userEdu} setter={setUserEdu}/>
           <UserEduinfo userEdu ={userEdu}></UserEduinfo>        
            </>
        )
    }


export { UserEduinfo, EducationInfo, changeEducationInfo };
