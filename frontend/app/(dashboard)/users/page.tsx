"use client";

import { useEffect, useState } from "react";
import { Modal } from "@/components/Modal";
import { SearchBar } from "@/components/SearchBar";
import { UserForm } from "@/components/UserForm";
import { UserTable } from "@/components/UserTable";
import { PlusIcon } from "@/components/icons";
import { createUser, deleteUser, getUsers, updateUser } from "@/lib/api/users";
import { User, UserFilters, UserFormValues } from "@/lib/types";

const defaultFilters: UserFilters = {
  query: "",
  role: "all",
  status: "all",
};

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [filters, setFilters] = useState<UserFilters>(defaultFilters);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  async function loadUsers(nextFilters: UserFilters = filters) {
    const data = await getUsers(nextFilters);
    setUsers(data);
  }

  useEffect(() => {
    let cancelled = false;

    void getUsers(filters).then((data) => {
      if (!cancelled) {
        setUsers(data);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [filters]);

  async function handleCreate(values: UserFormValues) {
    await createUser(values);
    setIsModalOpen(false);
    await loadUsers();
  }

  async function handleUpdate(values: UserFormValues) {
    if (!selectedUser) {
      return;
    }

    await updateUser(selectedUser.id, {
      ...values,
      password: values.password || selectedUser.password || "",
    });
    setSelectedUser(null);
    setIsModalOpen(false);
    await loadUsers();
  }

  async function handleDelete(user: User) {
    const confirmed = window.confirm(`Delete ${user.name}? This action cannot be undone.`);
    if (!confirmed) {
      return;
    }

    await deleteUser(user.id);
    await loadUsers();
  }

  return (
    <div className="grid gap-6">
      <section className="card fade-up rounded-[32px] p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-secondary)]">
              User Management
            </p>
            <h2 className="section-title mt-2 text-3xl font-bold">Manage users with precision</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--color-text-secondary)]">
              Search by name or email, filter by role and status, and maintain complete CRUD control.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedUser(null);
              setIsModalOpen(true);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--color-primary)] px-5 py-3 font-semibold text-white transition hover:bg-[var(--color-primary-dark)]"
          >
            <PlusIcon className="h-4 w-4" />
            Add User
          </button>
        </div>

        <div className="mt-6">
          <SearchBar filters={filters} onChange={setFilters} />
        </div>
      </section>

      <UserTable
        users={users}
        onEdit={(user) => {
          setSelectedUser(user);
          setIsModalOpen(true);
        }}
        onDelete={handleDelete}
      />

      <Modal
        open={isModalOpen}
        onClose={() => {
          setSelectedUser(null);
          setIsModalOpen(false);
        }}
        title={selectedUser ? "Edit user" : "Add new user"}
        description="Maintain account data, role assignment, and activation status from one place."
      >
        <UserForm
          mode={selectedUser ? "edit" : "create"}
          initialValues={selectedUser}
          onSubmit={selectedUser ? handleUpdate : handleCreate}
          onCancel={() => {
            setSelectedUser(null);
            setIsModalOpen(false);
          }}
        />
      </Modal>
    </div>
  );
}
