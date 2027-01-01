
export default {
  async fetch(request) {
    const data = {
      status: "success",
      pesan: "Backend Cloudflare Worker berhasil berjalan!",
      aplikasi: "Praktikum Komputasi Awan",
      kelompok: "Praktikum Cloudflare"
    };

    return new Response(
      JSON.stringify(data, null, 2),
      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    );
  }
};
