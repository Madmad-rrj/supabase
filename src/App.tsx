import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { format } from "date-fns";

type Employee = {
  id: string;
  name: string;
  avatar: string;
  created_at: string;
};

function App() {
  const [employees, setEmployees] = useState<Employee[]>([]);

 const fetchEmployees = async () => {
  const { data, error } = await supabase
    .from("Employee")
    .select("*")
    .order("created_at", { ascending: false });

  console.log("DATA:", data);
  console.log("ERROR:", error);

  if (data) setEmployees(data);
};

  useEffect(() => {
    fetchEmployees();
  }, []);

  const deleteEmployee = async (id: string) => {
    await supabase.from("Employee").delete().eq("id", id);
    fetchEmployees();
  };

  const updateEmployee = async (id: string, oldName: string) => {
    const newName = prompt("Nhập tên mới:", oldName);

    if (!newName) return;

    await supabase
      .from("Employee")
      .update({ name: newName })
      .eq("id", id);

    fetchEmployees();
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Danh sách nhân viên</h1>

      {employees.map((emp) => {
        const avatarUrl = supabase
          .storage
          .from("avatars")
          .getPublicUrl(emp.avatar).data.publicUrl;

        return (
          <div
            key={emp.id}
            style={{
              border: "1px solid gray",
              padding: 10,
              marginBottom: 10
            }}
          >
            <img
              src={avatarUrl}
              width={100}
              height={100}
              style={{ objectFit: "cover" }}
            />

            <h3>{emp.name}</h3>

            <p>
              {format(
                new Date(emp.created_at),
                "dd/MM/yyyy"
              )}
            </p>

            <button
              onClick={() =>
                updateEmployee(emp.id, emp.name)
              }
            >
              Sửa tên
            </button>

            <button
              onClick={() => deleteEmployee(emp.id)}
              style={{ marginLeft: 10 }}
            >
              Xóa
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default App;