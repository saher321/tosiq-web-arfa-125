import React, { useEffect, useState } from 'react'
import WebLayout from '../../layouts/WebLayout.jsx'
import { Link } from 'react-router'
import axios from 'axios'
import { DEL_PROJECT_API, PROJECTS_API } from '../../utils/server_apis.js'
import { Pencil, Trash } from 'lucide-react'
import toast from 'react-hot-toast'
import moment from 'moment';
import { useAuth } from '../../store/useAuth.js'

const Projects = () => {
    const [projects, setProjects] = useState([])
    const token = useAuth(state => state.token)
    const getAllProjects = async () => {
        try {
            const response = await axios.get(PROJECTS_API)
            if (response.data.status == true){
                console.log(response.data.projects)
                setProjects(response.data.projects)
            }
        } catch (error) {
            console.log("Error:", error)
        }
    }

    const handleDeleteProject = async (id) => {
        if (!confirm("Delete this project forever?")) return;
        try {
            const response = await axios.delete(`${DEL_PROJECT_API}/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            if (response.data.status == true){
                toast.success(response.data.message)
                setProjects(response.data.projects)
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log("Error:", error)
        }
    }

    useEffect(() => {
        getAllProjects()
    }, [])
    return (
        <WebLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
                <p className="mt-1 text-sm text-slate-500">Manage your all projects in one go</p>
            </div>

            <div className="mt-6">
                {/* projects */}
                <section className="rounded-lg border border-slate-200 bg-white">
                    <div className="flex items-center justify-between px-5 py-4">
                        <h2 className="text-sm font-semibold">Project list</h2>
                        <Link to={'/projects/add'} className="text-sm text-teal-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600">
                            Add project
                        </Link>
                    </div>

                    <div className="w-full overflow-x-auto rounded-b-lg">
                        <table className="w-full min-w-[700px] divide-y divide-slate-200 text-left">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600">
                                        Sr#
                                    </th>
                                    <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600">
                                        Title
                                    </th>
                                    <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600">
                                        Customer
                                    </th>
                                    <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600">
                                        Deadline
                                    </th>
                                    <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600">
                                        Created at
                                    </th>
                                    <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-600">
                                        &nbsp;
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-200 bg-white">
                                { projects.length > 0 ? projects.map((p, i) => {
                                    return (
                                        <tr key={i} className="transition-colors hover:bg-slate-50">
                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-700">
                                                {i+1}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-900">
                                                {p.title}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                                                {p.customer?.fullName}
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm capitalize text-slate-600">
                                                { p.status == "active" ?
                                                <span className="bg-[#F1E7FE] text-[#7D23CC] rounded p-1 text-xs ">
                                                    {p.status}
                                                </span> :
                                                p.status == "pending" ?
                                                <span className="bg-[#FEEFD8]  text-[#B43713] rounded p-1 text-xs ">
                                                    {p.status}
                                                </span> :
                                                p.status == "cancelled" ?
                                                <span className="bg-[#FDE1E3] text-[#AA131F] rounded p-1 text-xs ">
                                                    {p.status}
                                                </span> :
                                                p.status == "completed" &&
                                                <span className="bg-[#DFFCE6] text-[#257339] rounded p-1 text-xs ">
                                                    {p.status}
                                                </span>
                                                }
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                                                <span className="bg-[#FDE1E3] text-[#AA131F] rounded p-1 text-xs font-bold">
                                                    {moment(p.deadLine).format('ll')}
                                                </span>
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                                                {moment(p.createdAt).format('ll')}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600">
                                                <div className='flex gap-3'>
                                                    <Link to={`/projects/edit/${p._id}`}>
                                                        <Pencil size={16} />
                                                    </Link>
                                                    <button onClick={() => handleDeleteProject(p._id)}>
                                                        <Trash size={16}/>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                }) : 
                                <tr className="transition-colors hover:bg-slate-50">
                                    <td colSpan={6} className="whitespace-nowrap px-6 py-4 text-sm text-slate-700">
                                        No records were found!
                                    </td>
                                </tr>
                                }
                            </tbody>
                        </table>
                    </div>

                </section>
            </div>
        </WebLayout>
    )
}

export default Projects