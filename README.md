# TLR - Campus Lost and Found tracking Portal 

Platform made to help track lost or found items for a school/college campus. Designed with features to search, sort of filter different items by category, to search for items. Give a descriptive report about the items they found/lost in school, to help others track it down, resolve the report if the item was recovered successfully.


## For review:
- While creating the account make sure to type in school/collage ids for registering to that campus’s portal here are the two test college and school ids in the database:
  - Collage: JECRC-JPR-2026
  - School: DPS-JPR-2026
- After completing the registration process, you will be driven to the portal page of that particular institution, where you can find the list of lost/found items on the home page.
- Since there is not much of the items added, you can add your own lost and found items.
- You can create new reports, give information about them, write down where to recover, how to contact them, and also add pictures of the items.


![Project Overview](./assets/HomePage.png)


## How I Build it:

### The Beginning:
I was motivated to create a platform designed to specifically track the lost items at campuses. Many students nowadays face the issue to properly report their lost items and find it difficult to retain them.


### The Idea: 
I was aspired to build a simple portal that could help the students easily track any lost item, found in their respective campuses.

### Planning:
The plan was to build a simple application, where few sections will be that would majorly focus on the reporting processes of lost/found items such as creating them, searching them, sorting and filtering them and managing them.

### Development and Challenges:

**Development:** The application was developed to look pretty basic, focusing only on reports of lost/found items, showing their images, user written description about them, also recovery steps. Search feature so that users can search if they are looking for a particular lost or found item, by name, or category.

**Challenges:** The challenges faced during the development was how to manage the school/college campus portals, how to saturate them, and have the different reports for each portal display on the correct one. Also sorting, and filtering of the reports was also a challenge i faced in development. 


## Features: 

You can create reports about your lost item in the campus, or report about a found item by you in the campus.

Giving details such as Item Name(mention what item was a bag, a pencil box, a water bottle or a science book, maths book etc.).

Giving a brief description about the item, what it exactly is like, what color is it, what is it inside, what exactly is on it, or likewise details, for other campus members on portal to understand better.

Giving recovery details, how can the person who found the lost item can help you recover it, or if you found the lost item, how can you help them recover it, you can mention phone numbers, location to reach out for recovery etc.

Location, date, and category, these are important fields worth mentioning while creating the report, it can help people track the item better on the portal.

Searching for an item, if someone has lost an item, they can go on searching for it if someone found it and reported it, or if someone found a lost item, they can check if someone reported lost item on the portal yet. The search feature allows for filtering based on the categories, and sorting for finding the latest or oldest reported item.

## Project Setup on Localhost:

- Please ensure to have node and npm installed on your systems
  - You need version 11.6.2 for running this.
- Clone the repo to your local device.
- Open the directory in your code editor(preferred vs code editor).
- Set up the environment variables as mentioned in the .env.example file:
  - Database Url: Go to neon, create an account if you don’t have one, set up a project naming it.
  - Copy the database url of postgresSQL database for the connection with the server.
  - Copy auth base url for the authentication in the application.
  - Store same AWS_ENDPOINT_URL_S3 value with s3 bucket name path in STORAGE_PUBLIC_URL env variable e.g. {s3_endpoint}/{bucket_name} and just Hostname of AWS_ENDPOINT_URL_S3 to IMAGE_HOSTNAME env variable. Hostname is the url without the https scheme and path i.e. https://example.com/users/1 hostname will be example.com
- Run **npm install** in your terminal to install all the packages for the application.
- Run **npm run dev** or **npm run build** and then **npm run start** for running the application.
- Visit http://localhost:3000/ for exploring the website.

## Tech Stack:

Nextjs 16, React 19, Tailwindcss 4, Neon Serverless PostgreSQL, Managed Neon Authentication, Neon S3 compatible Object Storage


## Limitations:

The platform only allows for user registration without confirming their status in the campus(student or a faculty member), meaning it doesn’t give access to a top level role for modification or monitoring in the application.

The search feature is limited only to sorting in ascending or descending order of created_at, it doesn’t allow for sorting for a particular date, time, month or year.

No profile editing options are available, the profile is created default without image, containing the name of the user and email for identity.

There is no personal way currently to communicate with the person who created the report for the recovery of the items, you have to rely on if the user have created a section for recovery or ask the faculty of the campus directly for finding the user.

## AI Disclosure:

Giving suggestions for the ui, it was looking at particular designs suggested by it and also only, brainstorming to come up with the design and style for this application rather than relying completely on ai for copy paste.

Suggesting the database table structure and also relationships between different table for robust dataflow and usage in the application.

Fixing bugs appearing in the ui, while building, also the bugs appearing inside the server during request flows.

Suggesting libraries like lucide-react, sonner, for the ui designs, also getting the docs for usage of aws storage.


## Website pages:

### Login Page

![Login Page](./assets/LoginPage.png)

### Register Page

![Register Page](./assets/RegisterPage.png)

### Home Page

![Home Page](./assets/HomePage.png)

### Report Page

![Report Page](./assets/ReportPage.png)

### Search Page

![Search Page](./assets/SearchPage.png)

### Manage Report Page

![Manage Report Page](./assets/MyReportPage.png)