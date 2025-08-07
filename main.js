class Todos {
  constructor(url) {
    this.API = url;
    this.box = document.querySelector(".box");
    this.get();
    this.btnAdd = document.querySelector(".btnAdd");
    this.addDialog = document.querySelector(".addDialog");
    this.cancelAdd = document.querySelector(".cancelAdd");
    this.formAdd = document.querySelector(".formAdd");
    this.idx = null;
    this.editeDialog = document.querySelector(".editeDialog");
    this.formEdite = document.querySelector(".formEdite");
    this.cancelEdite = document.querySelector(".cancelEdite");
    this.search = document.querySelector(".search");
    this.select = document.querySelector(".select");

    this.btnAdd.onclick = () => {
      this.addDialog.showModal();
    };
    this.cancelAdd.onclick = () => {
      this.addDialog.close();
    };
    this.cancelEdite.onclick = () => {
      this.editeDialog.close();
    };

    this.search.oninput = () => {
      this.get();
    };
    this.select.onchange = () => {
      this.get();
    };

    this.formAdd.onsubmit = (e) => {
      e.preventDefault();
      let newUser = {
        name: this.formAdd["title"].value,
        status: false,
      };
      this.addUser(newUser);
      this.addDialog.close();
      this.formAdd.reset();
    };

    this.formEdite.onsubmit = (e) => {
      e.preventDefault();
      let newUser = {
        name: this.formEdite["title"].value,
        status: false,
      };
      this.editeUser(this.idx, newUser);
      this.editeDialog.close();
      this.formEdite.reset();
    };
  }
  async get() {
    try {
      let res = await fetch(this.API);
      let data = await res.json();
      let filters = this.applyFilters(data);
      this.getData(filters);
    } catch (error) {
      console.log(error);
    }
  }
  async addUser(user) {
    try {
      await fetch(`${this.API}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });
      this.get();
    } catch (error) {
      console.log(error);
    }
  }
  async deleteUser(id) {
    try {
      await fetch(`${this.API}/` + id, {
        method: "DELETE",
      });
      this.get();
    } catch (error) {
      console.log(error);
    }
  }

  async checkedUser(elem) {
    elem.status = !elem.status;
    try {
      await fetch(
        "https://687f2e50efe65e520088a330.mockapi.io/tableUsers/" + elem.id,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(elem),
        }
      );
      this.get();
    } catch (error) {
      console.log(error);
    }
  }

  async editeUser(id, newUser) {
    try {
      await fetch(`${this.API}/` + id, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newUser),
      });
      this.get();
    } catch (error) {
      console.log(error);
    }
  }

  applyFilters(data) {
    const searchValue = this.search.value.trim().toLowerCase();
    const statusFilter = this.select?.value || "all";

    return data
      .filter((elem) => {
        if (!searchValue) return true;
        return elem.name.toLowerCase().includes(searchValue);
      })
      .filter((elem) => {
        if (statusFilter === "all") return true;
        if (statusFilter === "active") return elem.status === true;
        if (statusFilter === "inActive") return elem.status === false;
        return true;
      });
  }

  getData(data) {
    this.box.innerHTML = "";

    data.forEach((elem) => {
      let container = document.createElement("div");
      let name = document.createElement("h3");
      let btnDelete = document.createElement("button");
      let checkBox = document.createElement("input");
      let btnEdit = document.createElement("button");

      name.innerHTML = elem.name;
      btnDelete.innerText = "Delete";
      checkBox.type = "checkbox";
      checkBox.checked = elem.status;
      btnEdit.innerText = "Edit";

      if (elem.status) {
        name.style.textDecoration = "line-through";
      }

      btnDelete.onclick = () => {
        this.deleteUser(elem.id);
      };

      checkBox.onclick = () => {
        this.checkedUser(elem);
      };

      btnEdit.onclick = () => {
        this.editeDialog.showModal();
        this.formEdite["title"].value = name.innerHTML;
        this.idx = elem.id;
      };

      container.append(name, btnDelete, btnEdit, checkBox);
      this.box.appendChild(container);
    });
  }
}

new Todos("https://687f2e50efe65e520088a330.mockapi.io/tableUsers");
