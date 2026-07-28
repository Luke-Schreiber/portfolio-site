"use client"

import { useState } from "react"
import { companies, type CompanyData } from "./company-data"
import Link from "next/link"

export function CareerSection({
  showFullCareerLink = false,
  className = "",
}: {
  showFullCareerLink?: boolean
  className?: string
}) {
  const [activeCompany, setActiveCompany] = useState<string>(companies[0].id)

  const activeCompanyData = companies.find((company) => company.id === activeCompany) as CompanyData

  return (
    <section className={`${className} flex flex-col`}>
      <div>
        <div className="flex flex-wrap mt-8 mb-8 overflow-x-auto pb-2">
          {companies.map((company) => (
            <button
              key={company.id}
              onClick={() => setActiveCompany(company.id)}
              className={`mr-4 px-0 py-1 transition-colors relative text-left ${
                activeCompany === company.id
                  ? 'text-black dark:text-white after:content-[""] after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-black dark:after:bg-white'
                  : "text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
              }`}
            >
              {company.name}
            </button>
          ))}
        </div>
        <div className="mt-2 min-h-[400px]">
          {" "}
          {/* Add a minimum height here */}
          {activeCompanyData.roles.map((role, index) => (
            <div key={index} className="mb-6">
              <div>
                <div>
                  <h3 className="text-xl font-semibold mb-1">{role.title}</h3>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-2">{role.period}</p>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-300">
                    {role.description.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {showFullCareerLink && (
        <div className="mt-auto pt-4">
          <Link
            href="/career"
            className="text-base text-gray-600 dark:text-gray-400 hover:text-white group inline-flex items-center"
          >
            <span className="hover:underline">Full Career</span>
            <span className="ml-1 transition-transform duration-300 ease-in-out group-hover:-translate-y-1">↗</span>
          </Link>
        </div>
      )}
    </section>
  )
}

