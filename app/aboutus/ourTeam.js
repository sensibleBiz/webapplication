const people = [
    {
      name: 'Amrut Nerlikar',
      role: 'Founder / CEO',

      imageUrl:
        'https://placehold.co/256x256.png',
    },
    {
        name: 'Ambadas Nerlikar',
        role: 'CTO',
        imageUrl:
          'https://placehold.co/256x256.png',
      },
      {
        name: 'Pavitra Nerlikar',
        role: 'Software Team Lead',
        imageUrl:
          'https://placehold.co/256x256.png',
      },
      {
        name: 'Rohit Tamkar',
        role: 'Software Team Manager',
        imageUrl:
          'https://placehold.co/256x256.png',
      },
      {
        name: 'Piyush Thakur',
        role: 'UX/UI Design Lead',
        imageUrl:
          'https://placehold.co/256x256.png',
      },
      {
        name: 'Yogesh Patvardhan',
        role: 'Sales Lead Manager',
        imageUrl:
          'https://placehold.co/256x256.png',
      },
      {
        name: 'Mahesh Gawade',
        role: 'Acoount Head',
        imageUrl:
          'https://placehold.co/256x256.png',
      },
      {
        name: 'Shrikant Koli',
        role: 'Senior Software Developer',
        imageUrl:
          'https://placehold.co/256x256.png',
      },
       {
         name: 'Ravi Dhamne',
         role: 'Software Developer',
         imageUrl:
           'https://placehold.co/256x256.png',
       },
       {
        name: 'Maheshwar Sen',
        role: 'Production',
        imageUrl:
          'https://placehold.co/256x256.png',
      }
  ]
  
  export default function OurTeam() {
    return (
      <div className="bg-white py-24 sm:py-12
      ">
        <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-20 px-6 lg:px-8 xl:grid-cols-3">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Meet our Team</h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
            Sensible is always on the look-out for passionate and talented individuals. If you think you have the zest to work, learn, and have fun, then this is your nirvana!
            </p>
          </div>
          <ul role="list" className="grid gap-x-8 gap-y-12 sm:grid-cols-3 sm:gap-y-16 xl:col-span-2">
            {people.map((person) => (
              <li key={person.name}>
                <div className="flex items-center gap-x-6">
                  <img alt="" src={person.imageUrl} className="h-16 w-16 rounded-full" />
                  <div>
                    <h3 className="text-base font-semibold leading-7 tracking-tight text-gray-900">{person.name}</h3>
                    <p className="text-sm font-semibold leading-6 text-indigo-600">{person.role}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }
  