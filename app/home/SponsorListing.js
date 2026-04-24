function Sponsors() {
  const sponsors = [
    { id: 1, img: "/image/sponsors/client_1.jpg" },
    { id: 2, img: "/image/sponsors/client_2.png" },
    { id: 3, img: "/image/sponsors/client_3.png" },
    { id: 4, img: "/image/sponsors/client_4.png" },
    { id: 5, img: "/image/sponsors/client_5.jpg" },
    { id: 6, img: "/image/sponsors/client_6.jpg" },
    { id: 7, img: "/image/sponsors/client_7.png" },
    { id: 8, img: "/image/sponsors/client_8.png" },
    //{ id: 9, img: "/image/sponsors/southx.png" },
    //{ id: 10, img: "/image/sponsors/southx.png" }
  ];

  return (
    <div className="grid grid-cols-4 items-center gap-4">
      {sponsors.map((client) => {
        return (
          <div className="flex justify-center" key={client.id}>
            <img className="w-[100%]" src={client.img} alt="Client_image" />
          </div>
        );
      })}
    </div>
  );
}
export default Sponsors;
