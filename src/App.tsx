import './App.css'
function Status () {
const studentName: string = "Jamal Salsalani";
const course: string = "BSIT – 3A";
const isEnrolled: number = 30;
const subjects: string[] = ["Web Development", "Data Structures", "Networking", "Information Tech"];
  return (
    <>
        <h1>{studentName}</h1>
        <p>{course}</p>
        {/* ? = if statement
            : = if else or else 
        */}
        {isEnrolled == 10 ? (<p>{studentName} is enrolled</p>) : isEnrolled == 20 ? (<p>{studentName} is currently enrolling</p>) : (<p>{studentName} is not enrolled</p>)}
        {/* for loop example 
         */}
        <ul>
        {subjects.map((subject, index) => (
        <li key={index}>{subject}</li> ))}
       
        </ul>
    </>

  )

 
}

function App() {


  const name: string = "Vejee Jon D. Olo-an"
  const title: string = "Personal Information"
  const age: number = 18
  const gender: string = "Male"
  const place_of_birth: string = "Buguias, Benguet"
  const date_of_birth: string = "June 24, 2007"
  let contacts: string = "0912123123123"

  return (
    <>
      <Status />
      <div className='body'>
      <h1>{name}</h1><br></br>
        <div className='title'>
          <h2>{title}</h2>
            <hr></hr>
              <table>
                <tr>
                  <td className = "Indicator">Age: </td>
                  <td>&nbsp;</td>
                  <td>{age}</td>
                </tr>

                <tr>
                  <td className = "Indicator">Gender:</td>
                  <td>&nbsp;</td>
                  <td>{gender}</td>
                </tr>

                <tr>
                  <td className = "Indicator">Date of Birth: </td>
                  <td>&nbsp;</td>
                  <td>{date_of_birth}</td>
                </tr>

                <tr>
                  <td className = "Indicator">Place of Birth: </td>
                  <td>&nbsp;</td>
                  <td>{place_of_birth}</td>
                </tr>

                <tr>
                  <td className = "Indicator">Contacts: </td>
                  <td>&nbsp;</td>
                  <td>{contacts}</td>
                </tr>
              </table>
        </div>
          

        <div>
          <h2>Education</h2>
          <hr></hr>
            <table>
              <tr>
                <td className = "Indicator">College: </td>
                <td>&nbsp;</td>
                <td>
                  August 2025 - Present<br></br> 
                  Bachelor of Science in Information Technology<br></br>
                  University of Baguio<br></br>
                  Baguio City<br></br>
                </td>
              </tr>

              <tr>
                <td className = "Indicator">Highschool: </td>
                <td>&nbsp;</td>
                <td>
                  August 2019 - May 2025<br></br> 
                  Cordillera Career Development College<br></br>
                  La Trinidad<br></br>
                </td>
              </tr>

              <tr>
                <td className = "Indicator">Elementary: </td>
                <td>&nbsp;</td>
                <td>
                  March 2019<br></br> 
                  Buyagan Elementary School<br></br>
                  La Trinidad<br></br>
                </td>
              </tr>
            </table>
        </div>

        <div>
          <h2>Awards & Recognition</h2>
          <hr></hr>
            <table>
              <tr>
                <td className = "Indicator">Champion: </td>
                <td>&nbsp;</td>
                <td>2025 CCDC Intrams (Volleyball)</td>
              </tr>

              <tr>
                <td className = "Indicator">1st Runner Up: </td>
                <td>&nbsp;</td>
                <td>2023 CCDC Intrams (Overall)</td>
              </tr>

              <tr>
                <td className = "Indicator">2nd Runner Up: </td>
                <td>&nbsp;</td>
                <td>2023 CCDC Intrams (Badminton)</td>
              </tr>
            </table>
        </div>

        <div>
        <h2>Skills & Talents</h2>
          <hr></hr>
          <p>Playing the guitar, solving rubiks cube, Editing (videos and pictures)</p>
        </div>
        </div>
    </>
  )
}

export default App