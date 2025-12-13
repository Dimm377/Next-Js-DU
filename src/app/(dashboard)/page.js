"use client";

import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import IconButton from "@mui/material/IconButton";
import Collapse from "@mui/material/Collapse";

import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import EditNoteIcon from "@mui/icons-material/EditNote";
import TitleIcon from "@mui/icons-material/Title";
import NotesIcon from "@mui/icons-material/Notes";
import EditIcon from "@mui/icons-material/Edit"; // New Import
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog"; // New Import
import DialogActions from "@mui/material/DialogActions"; // New Import
import DialogContent from "@mui/material/DialogContent"; // New Import
import DialogTitle from "@mui/material/DialogTitle"; // New Import
import AssignmentIcon from "@mui/icons-material/Assignment";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";

export default function DashboardPage() {
  const { user } = useAuth();
  
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTodo, setNewTodo] = useState("");
  
  // Edit State
  const [openEdit, setOpenEdit] = useState(false);
  const [editData, setEditData] = useState({ id: null, title: "", description: "" });

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await fetch("/api/todos");
      if (res.ok) {
        const data = await res.json();
        setTodos(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    const title = newTodo.trim(); // simpan dulu sebelum reset
    const tempId = Date.now();
    const optimisticTodo = { id: tempId, title, description: null, completed: false };
    setTodos([optimisticTodo, ...todos]);
    setNewTodo("");

    try {
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }), // pakai variabel yang disimpan
      });
      if (res.ok) {
        const savedTodo = await res.json();
        setTodos((prev) => prev.map((t) => (t.id === tempId ? savedTodo : t)));
      } else {
        // Clone response because we might need to read it as text if json fails or is empty
        const resClone = res.clone();
        try {
            const errorData = await res.json();
            console.error("Add failed JSON:", errorData);
            const msg = errorData.message || errorData.error || "Unknown error";
            alert(`Gagal menambah tugas: ${msg}`);
        } catch (e) {
            const text = await resClone.text();
            console.error("Add failed Text:", text);
            alert(`Gagal menambah tugas (Server Error ${res.status}): ${text.substring(0, 100)}`);
        }
        fetchTodos();
      }
    } catch (err) {
      console.error(err);
      fetchTodos();
    }
  };

  const handleToggle = async (id, completed) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, completed: !completed } : t))
    );

    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !completed }),
      });
      if (!res.ok) throw new Error("Failed to update status");
    } catch (err) {
      fetchTodos();
    }
  };

  const handleDelete = async (id) => {
    setTodos(todos.filter((t) => t.id !== id));
    try {
      const res = await fetch(`/api/todos/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
    } catch (err) {
      fetchTodos();
    }
  };

  const handleEditClick = (todo) => {
    setEditData({ id: todo.id, title: todo.title, description: todo.description || "" });
    setOpenEdit(true);
  };

  const handleEditClose = () => {
    setOpenEdit(false);
    setEditData({ id: null, title: "", description: "" });
  };

  const handleEditSave = async () => {
    if (!editData.title.trim()) return;

    // Optimistic update
    setTodos((prev) =>
      prev.map((t) =>
        t.id === editData.id
          ? { ...t, title: editData.title, description: editData.description }
          : t
      )
    );
    handleEditClose();

    try {
      const res = await fetch(`/api/todos/${editData.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editData.title,
          description: editData.description,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to update todo");
      }
    } catch (err) {
      console.error(err);
      fetchTodos();
    }
  };

  const completedCount = todos.filter((t) => t.completed).length;
  const totalCount = todos.length;
  const activeCount = totalCount - completedCount;
  const progress = totalCount === 0 ? 0 : (completedCount / totalCount) * 100;

  return (
    <Box
      sx={{
        maxWidth: 1200,
        margin: "0 auto",
        p: { xs: 2, md: 4 },
        pt: { xs: 12, md: 12 },
      }}
    >
      {/* Simple Add Task */}
      <Box sx={{ mb: 4, display: "flex", justifyContent: "center" }}>
        <Card
          component="form"
          onSubmit={handleAddTodo}
          sx={{
            p: 0.5,
            pl: 2,
            display: "flex",
            alignItems: "center",
            borderRadius: 50,
            width: { xs: "100%", md: 600 },
            boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
            background: "rgba(30, 30, 46, 0.7)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(137, 180, 250, 0.15)",
          }}
        >
          <TextField
            fullWidth
            variant="standard"
            placeholder="Tambah tugas baru..."
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            InputProps={{
              disableUnderline: true,
              sx: { fontSize: "1rem" },
            }}
          />
          <IconButton
            type="submit"
            sx={{
              bgcolor: "primary.main",
              color: "#11111b",
              "&:hover": { bgcolor: "primary.light" },
              m: 0.5,
            }}
          >
            <AddIcon fontSize="small" />
          </IconButton>
        </Card>
      </Box>



      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 4 }}>
        <Box sx={{ flex: 1, p: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <AssignmentIcon sx={{ fontSize: 32, color: "primary.main" }} />
            <Box>
              <Typography variant="h4" fontWeight="800" color="text.primary">
                {totalCount}
              </Typography>
              <Typography
                variant="subtitle2"
                color="text.secondary"
                fontWeight="600"
              >
                Active Tasks
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{ flex: 1, p: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <AccessTimeIcon sx={{ fontSize: 32, color: "warning.main" }} />
            <Box>
              <Typography variant="h4" fontWeight="800" color="text.primary">
                {activeCount}
              </Typography>
              <Typography
                variant="subtitle2"
                color="text.secondary"
                fontWeight="600"
              >
                Pending
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{ flex: 1, p: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <CheckCircleIcon sx={{ fontSize: 32, color: "success.main" }} />
            <Box>
              <Typography variant="h4" fontWeight="800" color="text.primary">
                {completedCount}
              </Typography>
              <Typography
                variant="subtitle2"
                color="text.secondary"
                fontWeight="600"
              >
                Completed
              </Typography>
            </Box>
          </Box>
        </Box>
      </Stack>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
          <CircularProgress color="primary" />
        </Box>
      ) : (
        <Stack spacing={2}>
          <AnimatePresence mode="popLayout">
            {todos.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Box
                  sx={{
                    textAlign: "center",
                    mt: 8,
                    opacity: 0.8,
                    p: 10,
                    borderRadius: 4,
                    bgcolor: "rgba(30, 30, 46, 0.2)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: 300,
                  }}
                >
                  <AssignmentIcon
                    sx={{
                      fontSize: 64,
                      color: "text.secondary",
                      mb: 2,
                      opacity: 0.5,
                    }}
                  />
                  <Typography
                    variant="h4"
                    color="text.secondary"
                    fontWeight="700"
                  >
                    Santai, {user?.name || "Teman"}
                  </Typography>
                  <Typography
                    variant="h6"
                    color="text.secondary"
                    sx={{ mt: 1, opacity: 0.7 }}
                  >
                    Belum ada tugas nih
                  </Typography>
                </Box>
              </motion.div>
            )}
            {todos.map((todo) => (
              <Card
                component={motion.div}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={todo.id}
                sx={{
                  p: 2.5,
                  borderRadius: 3,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  transition: "all 0.2s",
                  border: "1px solid rgba(137, 180, 250, 0.1)",
                  boxShadow: "none",
                  bgcolor: "rgba(30, 30, 46, 0.4)",
                  "&:hover": {
                    bgcolor: "rgba(30, 30, 46, 0.6)",
                    borderColor: "rgba(137, 180, 250, 0.3)", // Subtle border highlight on hover
                  },
                  opacity: todo.completed ? 0.6 : 1,
                }}
              >
                <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 0.5, mr: 2 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700, // Increase title weight
                      textDecoration: todo.completed ? "line-through" : "none",
                      color: todo.completed ? "text.secondary" : "text.primary",
                      lineHeight: 1.2,
                      fontSize: "1.1rem", // Slightly larger
                      wordBreak: "break-word"
                    }}
                  >
                    {todo.title}
                  </Typography>
                  {todo.description && (
                    <Typography
                      variant="body2"
                      color="text.primary"
                      sx={{ 
                        opacity: 0.9,
                        fontWeight: 600,
                        lineHeight: 1.5,
                        wordBreak: "break-word",
                        fontStyle: "italic" // Added italic style
                      }}
                    >
                      {todo.description}
                    </Typography>
                  )}
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: 0.5 }}>
                    {todo.completed ? (
                      <>
                        <CheckCircleIcon sx={{ fontSize: 16, color: "success.main" }} />
                        <Typography variant="caption" color="text.secondary">
                          Selesai
                        </Typography>
                      </>
                    ) : (
                      <>
                        <CloseIcon sx={{ fontSize: 16, color: "error.main" }} />
                        <Typography variant="caption" color="text.secondary">
                          Belum Selesai
                        </Typography>
                      </>
                    )}
                  </Box>
                </Box>

                <Box sx={{ display: "flex", gap: 1 }}>
                  <IconButton
                    size="small"
                    onClick={() => handleEditClick(todo)}
                    sx={{
                      color: "primary.main",
                      bgcolor: "rgba(137, 180, 250, 0.1)",
                      "&:hover": { bgcolor: "rgba(137, 180, 250, 0.2)" },
                    }}
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>
                  <Button
                    size="small"
                    onClick={() => handleToggle(todo.id, todo.completed)}
                    sx={{
                      textTransform: "none",
                      fontWeight: 600,
                      px: 2,
                      py: 0.5,
                      borderRadius: 2,
                      color: todo.completed ? "warning.main" : "success.main",
                      bgcolor: todo.completed ? "rgba(249, 226, 175, 0.1)" : "rgba(166, 227, 161, 0.1)",
                      "&:hover": {
                        bgcolor: todo.completed ? "rgba(249, 226, 175, 0.1)" : "rgba(166, 227, 161, 0.1)",
                        boxShadow: "none",
                      },
                    }}
                    disableRipple
                  >
                    {todo.completed ? "Undo" : "Done"}
                  </Button>
                  <Button
                    size="small"
                    onClick={() => handleDelete(todo.id)}
                    sx={{
                      textTransform: "none",
                      fontWeight: 600,
                      px: 2,
                      py: 0.5,
                      borderRadius: 2,
                      color: "error.main",
                      bgcolor: "rgba(243, 139, 168, 0.1)",
                      "&:hover": {
                        bgcolor: "rgba(243, 139, 168, 0.1)",
                        boxShadow: "none",
                      },
                    }}
                    disableRipple
                  >
                    Clear
                  </Button>
                </Box>
              </Card>
            ))}
          </AnimatePresence>
        </Stack>
      )}
      {/* Edit Modal */}
      <Dialog
        open={openEdit}
        onClose={handleEditClose}
        PaperProps={{
          sx: {
            borderRadius: 3,
            bgcolor: "rgba(30, 30, 46, 0.85)", // Semi-transparent
            backdropFilter: "blur(12px)", // Glass effect
            backgroundImage: "none",
            border: "none",
            boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)", // Deep shadow for depth
            minWidth: { xs: "90%", sm: 400 },
          },
        }}
      >
        <DialogTitle sx={{ color: "text.primary", fontWeight: 700 }}>
          Edit Tugas
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
            <TextField
              label="Judul Tugas"
              fullWidth
              variant="outlined"
              value={editData.title}
              onChange={(e) =>
                setEditData({ ...editData, title: e.target.value })
              }
              sx={{
                "& .MuiOutlinedInput-root": {
                  color: "text.primary",
                  "& fieldset": { borderColor: "rgba(255, 255, 255, 0.2)" },
                  "&:hover fieldset": { borderColor: "primary.main" },
                },
                "& .MuiInputLabel-root": { color: "text.secondary" },
              }}
            />
            <TextField
              label="Deskripsi"
              fullWidth
              multiline
              rows={4}
              variant="outlined"
              value={editData.description}
              onChange={(e) =>
                setEditData({ ...editData, description: e.target.value })
              }
              sx={{
                "& .MuiOutlinedInput-root": {
                  color: "text.primary",
                  "& fieldset": { borderColor: "rgba(255, 255, 255, 0.2)" },
                  "&:hover fieldset": { borderColor: "primary.main" },
                },
                "& .MuiInputLabel-root": { color: "text.secondary" },
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2.5 }}>
          <Button 
            onClick={handleEditClose} 
            sx={{ 
              color: "text.secondary",
              bgcolor: "transparent",
              border: "1px solid",
              borderColor: "rgba(255, 255, 255, 0.2)",
              fontWeight: 700,
              "&:hover": { 
                bgcolor: "transparent",
                borderColor: "text.secondary",
                boxShadow: "none"
              } 
            }}
            disableRipple
          >
            Batal
          </Button>
          <Button
            onClick={handleEditSave}
            variant="contained"
            disableElevation
            sx={{
              bgcolor: "primary.main",
              color: "#1e1e2e",
              fontWeight: 700,
              "&:hover": { 
                bgcolor: "primary.main", 
                boxShadow: "none",
                opacity: 0.9 
              },
            }}
            disableRipple
          >
            Simpan
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
