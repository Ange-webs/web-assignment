import React, { useEffect, useState } from "react";
import axios from "axios";
import LibraryButton from "./LibraryButton";
import './Office.css';

const API = "http://localhost:8082/api/office";

function Office() {
    const [officeName, setOfficeName] = useState("");
    const [officeNmbr, setOfficeNmbr] = useState("");
    const [deleteNmbr, setDeleteNmbr] = useState("");
    const [offices, setOffices] = useState([]);
    const [search, setSearch] = useState(""); 
    async function loadOffices() {
        try {
            const response = await axios.get(API);
             setOffices(response.data);
        } catch (error) {
            console.error("Could not load offices:", error);
            alert("Could not load offices. Is the backend running?");
        }
    }
    useEffect(() => {
        loadOffices();
    }, []);
            

    async function saveOffice() {
        if (!officeName.trim() || !officeNmbr) {
            alert("Please enter the office name and number");
            return;
        }
        try {
            const response = await axios.post(`${API}/save`, {
                name: officeName,
                officeNumber: Number(officeNmbr)
            });
            console.log("Status:", response.status, "Data:", response.data);
            alert(`Office ${response.data.officeNumber} saved successfully`);
            setOfficeName("");
            setOfficeNmbr("");
            loadOffices();
        } catch (error) {
            console.log("Error status:", error.response?.status, "Data:", error.response?.data);
            if (error.response?.status === 409) {
                alert("Office already exists");
            } else {
                alert("Office is not saved");
            }
        }
    }

    async function deleteOffice() {
        if (!deleteNmbr) {
            alert("Please enter the office number to delete");
            return;
        }
        try {
            const response = await axios.delete(`${API}/deleteByNumber/${deleteNmbr}`);
            alert(response.data);
            setDeleteNmbr("");
            loadOffices();
        } catch (error) {
            alert(typeof error.response?.data === "string"
                ? error.response.data
                : "Delete failed");
        }
    }

    async function deleteOfficeById(office) {
        if (!window.confirm(`Delete office ${office.name} ?`)) {
            return;
        }
        try {
            const response = await axios.delete(`${API}/${office.id}`); 
            alert(response.data);
            loadOffices();
        } catch (error) {
            if (error.response?.status === 404) {
                alert("Office not found");
            } else {
                alert("Could not delete this office. It may be in use by a doctor.");
            }
        }
    }

        function updateOffice() {
            alert("Update will be implemented later");
        }

        const term = search.trim().toLowerCase();
        const filteredOffices = offices.filter(office =>
            String(office.name??"").toLowerCase().includes(term) ||
            String(office.officeNumber??"").includes(term)          
        );

    return (
        <div>
            <h1>SAVE OFFICE</h1>
            <label>OFFICE NAME: </label>
            <input type="text" value={officeName}
                onChange={e => setOfficeName(e.target.value)} /> <br />
            <label>OFFICE NUMBER: </label>
            <input type="number" value={officeNmbr}
                onChange={e => setOfficeNmbr(e.target.value)} /> <br />
            <LibraryButton buttonAction={saveOffice} buttonLabel="SAVE" />

            <h2>DELETE OFFICE</h2>
            <input type="number" placeholder="Office Number" value={deleteNmbr}
                onChange={e => setDeleteNmbr(e.target.value)} />
            <LibraryButton buttonAction={deleteOffice} buttonLabel="DELETE" />

            <h2>ALL OFFICES</h2>
           <input
           className="office-search"
           type="text"
           placeholder="Search by office name or number"
              value={search}
              onChange={e => setSearch(e.target.value)}
              />

              <table className="office-table">
              <thead>
              <tr>
                <th>#</th>
                <th>Office name</th>
                <th>Office number</th>
                <th>Actions</th>
              </tr>
              </thead>
              <tbody>
              {filteredOffices.length === 0 ? (
                <tr>
                    <td colSpan="4">No offices found</td>
                    </tr>
                    ) : (
                        filteredOffices.map((office, index) => (
                            <tr key={office.id}>
                                <td>{index + 1}</td>
                                <td>{office.name}</td>
                                <td>{office.officeNumber}</td>
                                <td>
                                    <LibraryButton buttonAction={updateOffice} buttonLabel="UPDATE" />
                                    <LibraryButton buttonAction={() => deleteOfficeById(office)} buttonLabel="DELETE" />
                                </td>
                            </tr>
                        ))
                    )}
              </tbody>
               </table>
    
                </div>
    );
}
            

export default Office