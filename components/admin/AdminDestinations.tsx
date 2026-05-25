import React, { useEffect, useState } from "react";

type Destination = {
  _id?: string;
  name: string;
  description: string;
  imageUrl: string;
  tags: string[];
  youtubeVideoId: string;
};

const AdminDestinations: React.FC = () => {
  const [list, setList] = useState<Destination[]>([]);
  const [error, setError] = useState("");

  const [form, setForm] = useState<Destination>({
    name: "",
    description: "",
    imageUrl: "",
    tags: [],
    youtubeVideoId: "",
  });

  const [tagsInput, setTagsInput] = useState("");

  // ================= LOAD DESTINATIONS =================
  const load = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/admin/destinations");
      const data = await res.json();
      setList(data);
    } catch (err) {
      setError("Failed to load destinations");
    }
  };

  useEffect(() => {
    load();
  }, []);

  // ================= ADD DESTINATION =================
  const add = async () => {
    try {
      if (!form.name || !form.description || !form.imageUrl) {
        alert("Please fill all required fields");
        return;
      }

      // 🔑 BACKEND-COMPATIBLE PAYLOAD (IMPORTANT FIX)
      const payload = {
        name: form.name,
        description: form.description,
        image: form.imageUrl, // backend expects "image"
        tags: tagsInput
          .split(",")
          .map(t => t.trim())
          .filter(Boolean),
        youtubeVideoId: form.youtubeVideoId,
      };

      const res = await fetch(
        "http://localhost:5000/api/admin/destinations",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        throw new Error("Add destination failed");
      }

      // ✅ CLEAR FORM (INCLUDING TAGS)
      setForm({
        name: "",
        description: "",
        imageUrl: "",
        tags: [],
        youtubeVideoId: "",
      });
      setTagsInput("");

      load();
    } catch (err) {
      alert("Failed to add destination");
    }
  };

  // ================= DELETE DESTINATION =================
  const remove = async (id: string) => {
    try {
      await fetch(
        `http://localhost:5000/api/admin/destinations/${id}`,
        { method: "DELETE" }
      );
      load();
    } catch (err) {
      alert("Failed to delete destination");
    }
  };

  return (
    <div className="text-white">
      <h3 className="text-2xl font-bold mb-4">Manage Destinations</h3>

      {error && <p className="text-red-400 mb-2">{error}</p>}

      {/* ===== ADD DESTINATION FORM ===== */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <input
          className="p-2 text-black rounded"
          placeholder="Destination Name"
          value={form.name}
          onChange={e =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          className="p-2 text-black rounded"
          placeholder="Image URL"
          value={form.imageUrl}
          onChange={e =>
            setForm({ ...form, imageUrl: e.target.value })
          }
        />

        <input
          className="p-2 text-black rounded col-span-2"
          placeholder="Tags (comma separated)"
          value={tagsInput}
          onChange={e => setTagsInput(e.target.value)}
        />

        <input
          className="p-2 text-black rounded col-span-2"
          placeholder="YouTube Video ID"
          value={form.youtubeVideoId}
          onChange={e =>
            setForm({
              ...form,
              youtubeVideoId: e.target.value,
            })
          }
        />

        <textarea
          className="p-2 col-span-2 text-black rounded"
          placeholder="Description"
          value={form.description}
          onChange={e =>
            setForm({
              ...form,
              description: e.target.value,
            })
          }
        />
      </div>

      <button
        onClick={add}
        className="bg-green-600 hover:bg-green-700 transition px-4 py-2 rounded mb-6 font-semibold"
      >
        Add Destination
      </button>

      {/* ===== DESTINATION LIST ===== */}
      {list.length === 0 && (
        <p className="text-gray-400">
          No destinations added yet
        </p>
      )}

      {list.map(d => (
        <div
          key={d._id}
          className="flex justify-between items-center border-b border-gray-600 py-2"
        >
          <span>{d.name}</span>
          <button
            onClick={() => remove(d._id!)}
            className="text-red-400 hover:text-red-500"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default AdminDestinations;
