import {useEffect , useState} from "react";

function fetchNotifications() {
    const [Data,setDate] = useState([]);
    const [notification , setNotifications] = useState([]);

    const getdata = () => {
        fetch("http://4.224.186.213/evaluation-service/notifications" , {
            method : "GET",
            headers :{
                "content-type" : "application/JSON",
                Authoriziation : " Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJtZWdhdmFydGhpbmluYXRhcmFqYW5AZ21haWwuY29tIiwiZXhwIjoxNzgyODAxMjQxLCJpYXQiOjE3ODI4MDAzNDEsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJhZWQ3MjhmNi1jMGE0LTRlZWMtODE3Zi01ZWQ1YjBlYjE4OWUiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJtZWdhdmFydGhpbmkgdiBuIiwic3ViIjoiYjAwNjQ5ODQtNjVlMi00MjY2LWE5OTMtYzk1NDRiNzYxZWI4In0sImVtYWlsIjoibWVnYXZhcnRoaW5pbmF0YXJhamFuQGdtYWlsLmNvbSIsIm5hbWUiOiJtZWdhdmFydGhpbmkgdiBuIiwicm9sbE5vIjoiMjNpdDI4IiwiYWNjZXNzQ29kZSI6IldqTnlDVCIsImNsaWVudElEIjoiYjAwNjQ5ODQtNjVlMi00MjY2LWE5OTMtYzk1NDRiNzYxZWI4IiwiY2xpZW50U2VjcmV0IjoicnpRVFBCSnV0cGJySFNIUyJ9.wiZQgNd2fVs_BcdPUf37_od77Lu-1aai3mzrBy-g604"
            },
        })
        .then((res) => res.json())
        .then((result) =>{
        console.log(result);
        setData = result
        })
        .catch((err) => console.log(err))
    }

    const addata = () =>{
        fetch("http://4.224.186.213/evaluation-service/notifications",{
            method : "POST",
            headers :{
                "content-type" : "application/json",
                Authorization : "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJtZWdhdmFydGhpbmluYXRhcmFqYW5AZ21haWwuY29tIiwiZXhwIjoxNzgyODAxMjQxLCJpYXQiOjE3ODI4MDAzNDEsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJhZWQ3MjhmNi1jMGE0LTRlZWMtODE3Zi01ZWQ1YjBlYjE4OWUiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJtZWdhdmFydGhpbmkgdiBuIiwic3ViIjoiYjAwNjQ5ODQtNjVlMi00MjY2LWE5OTMtYzk1NDRiNzYxZWI4In0sImVtYWlsIjoibWVnYXZhcnRoaW5pbmF0YXJhamFuQGdtYWlsLmNvbSIsIm5hbWUiOiJtZWdhdmFydGhpbmkgdiBuIiwicm9sbE5vIjoiMjNpdDI4IiwiYWNjZXNzQ29kZSI6IldqTnlDVCIsImNsaWVudElEIjoiYjAwNjQ5ODQtNjVlMi00MjY2LWE5OTMtYzk1NDRiNzYxZWI4IiwiY2xpZW50U2VjcmV0IjoicnpRVFBCSnV0cGJySFNIUyJ9.wiZQgNd2fVs_BcdPUf37_od77Lu-1aai3mzrBy-g604"
            },
        })
            .then((res) => res.json())
            .then((result) =>{
            console.log(result);
            setNotifications = result
            })
            .catch((err) => console.log(err))
    }
}
export default fetchNotifications