import { useState } from "react";
import './component.css'

// Separate function outside
function changePersonalinfo(event, setter, data) {
    switch (event.target.id) {
        case 'firstName':
            setter({...data, firstName: event.target.value});
            break;
        case 'lastName':
            setter({...data, lastName: event.target.value});
            break;
        case 'phoneNumber':
            setter({...data, phoneNumber: event.target.value});
            break;
        case 'email':
            setter({...data, email: event.target.value}); 
            break;
        case 'address':
            setter({...data, address: event.target.value});
            break;
        case 'occupation':
            setter({...data, occupation: event.target.value});
            break;
        case 'linkedin':
            setter({...data, linkedin: event.target.value});
            break;
        case 'aboutMe':
            setter({...data, aboutMe: event.target.value});
            break;
        default:
            break;
    
    }
}

// PersonalDetails component
function PersonalDetails({ user, setter }) {
    return (
        <>
            <h2>Personal Details</h2>
            <form id="personalDetails">
                
                <label htmlFor="firstName">
                    First Name: 
                    <input 
                        type="text" 
                        name="firstName" 
                        id="firstName" 
                        placeholder="Fahad" 
                        value={user.firstName} 
                        onChange={(event) => changePersonalinfo(event, setter, user)}
                    />
                </label>
                
                <label htmlFor="lastName">
                    Last Name:
                    <input 
                        type="text" 
                        name="lastName" 
                        id="lastName" 
                        placeholder="Hasan" 
                        value={user.lastName} 
                        onChange={(event) => changePersonalinfo(event, setter, user)}
                    />
                </label>
                
                <label htmlFor="phoneNumber">
                    Phone Number: 
                    <input 
                        type="number" 
                        name="phoneNumber" 
                        id="phoneNumber" 
                        placeholder="**********" 
                        value={user.phoneNumber} 
                        onChange={(event) => changePersonalinfo(event, setter, user)}
                    />
                </label>        
                
                <label htmlFor="email">
                    Email-Address: 
                    <input 
                        type="email" 
                        name="email" 
                        id="email" 
                        placeholder="fahadcode1@proton.me" 
                        value={user.email} 
                        onChange={(event) => changePersonalinfo(event, setter, user)}
                    />
                </label>
                
                <label htmlFor="address">
                    Address: 
                    <input 
                        type="text" 
                        name="address" 
                        id="address" 
                        placeholder="23 Rimu Street Te Aro, Wellington 6011 New Zealand" 
                        value={user.address} 
                        onChange={(event) => changePersonalinfo(event, setter, user)}
                    />
                </label>
                <label htmlFor="occupation">
                    Occupation: 
                    <input 
                        type="text" 
                        name="occupation" 
                        id="occupation" 
                        placeholder="Junior Developer" 
                        value={user.occupation} 
                        onChange={(event) => changePersonalinfo(event, setter, user)}
                    />
                </label>
                <label htmlFor="linkedin">
                    Linkedin: 
                    <input 
                        type="text" 
                        name="linkedin" 
                        id="linkedin" 
                        placeholder="https://linkedin.com/username" 
                        value={user.linkedin} 
                        onChange={(event) => changePersonalinfo(event, setter, user)}
                    />
                </label>
                <label htmlFor="aboutMe">
                    About Me: 
                    <input 
                        type="text" 
                        name="aboutMe" 
                        id="aboutMe" 
                        placeholder="Highly motivated and results-oriented Web Developer with 4 years of experience in building user-friendly and responsive web applications. Proven ability to design, develop, and implement web applications using a variety of programming languages and frameworks. Passionate about creating innovative and performant web experiences." 
                        value={user.aboutMe} 
                        onChange={(event) => changePersonalinfo(event, setter, user)}
                    />
                </label>
            </form>
        </>
    );
}

// UserInfo component
function UserInfo({ user }) {
    return (
        <>  
            <h1>
                {user.firstName}
                <span>{' '}</span>
                {user.lastName}
            </h1>
            <p><strong>Phone Number : </strong> {user.phoneNumber}</p>
            <p><strong>Email-Address : </strong>{user.email}</p> { }
            <p><strong>Address : </strong>{user.address}</p>
            <p><strong>Occupation : </strong> {user.occupation}</p>
            <p><strong>LinkedIn : </strong>{user.linkedin}</p>
            <p><strong>About Myself : </strong> {user.aboutMe}</p>
        </>
    );
}


export default function MainComponent() {
    const [user, setUser] = useState({
        firstName: '',
        lastName: '',
        phoneNumber: '',
        email: '', 
        address: '',
        occupation : '',
        linkedin : '',
        aboutMe : ''

    });

    return (
        <div>
            <Sidebar />
            <PersonalDetails user={user} setter={setUser} />
            <UserInfo user={user} />
        </div>
    );
}


export { PersonalDetails, UserInfo, changePersonalinfo };

