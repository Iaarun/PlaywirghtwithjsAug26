import {test, expect} from '@playwright/test'

 const employee={
    "first_name": "Aruntest123",
    "last_name": "Singh",
    "email": "arun.singh@adobe.com",
    "id": "XnAL2zJCzKY"
}

test("Get all employees",async({request})=>{

    const baseURL= 'http://localhost:3000/employees'
   const getResponse= await request.get(baseURL)
   console.log(await getResponse.status())
   console.log(await getResponse.statusText())
   console.log(await getResponse.headersArray())
   console.log(await getResponse.headers())
   console.log(await getResponse.text())

   await expect(getResponse).toBeOK()
   await expect(getResponse.status()).toBe(200)

})
test("create  employees",async({request})=>{

   const employeeurl= '/employees'
   const employeedata={
    "first_name": "Aruntest123",
    "last_name": "Singh",
    "email": "arun.singh@adobe.com"
}

  const createresponse= await request.post(employeeurl,{data:employeedata})
  console.log(await createresponse.status())
  console.log(await createresponse.text())
  console.log(await createresponse.json())

 const {id}= await createresponse.json()

 console.log(id)

  
   

})