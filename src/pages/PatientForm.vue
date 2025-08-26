<script setup>
import { usePatientStore } from '@/stores';
import { onMounted, reactive, ref, toRefs, KeepAlive } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute()
const router = useRouter()
const store = usePatientStore()
const isEdit = ref(false)
const imageSrc = ref('')
const nameRef = ref(null)
const form = reactive({
    name: {
        groupKey: 'PRK001',
        data: '',
    },
    password: '',
    email: '',
    gender: '',
    number: '',
    date: '',
    time: '',
    color: '',
    desc: '',
    file: '',
    checkbox: false,
    radio: '',
    range: '',
    url: '',
    search: '',
    tel: '',
})
const { name, range, password, email, gender, number, date, time, color, desc, file, checkbox, radio, url, search, tel } = toRefs(form)
const errors = reactive({})

onMounted(() => {
    if (route.params.id) {
        isEdit.value = true
        const patient = store.findPatientId(Number(route.params.id))
        if (patient) {
            Object.assign(form, patient)
        }
    }
})

//  rules for each field
const rules = {
    name: (val) => (!!val?.data ? "" : "Name is required"),
    email: (val) => (/\S+@\S+\.\S+/.test(val) ? "" : "Enter valid email"),
    password: (val) => (val.length >= 6 ? "" : "Password must be at least 6 characters"),
    gender: (val) => (!!val ? "" : "Select a gender"),
    number: (val) => (val > 0 ? "" : "Enter a valid number"),
    date: (val) => (!!val ? "" : "Date is required"),
    time: (val) => (!!val ? "" : "Time is required"),
    color: (val) => (!!val ? "" : "Pick a color"),
    desc: (val) => (!!val ? "" : "Description is required"),
    file: (val) => (val instanceof File ? "" : "File is required"),
    checkbox: (val) => (val ? "" : "You must accept terms"),
    radio: (val) => (!!val ? "" : "Pick one option"),
    range: (val) => (!!val ? "" : "Set a range"),
    url: (val) => (/^(https?:\/\/)/.test(val) ? "" : "Enter a valid URL"),
    search: (val) => (!!val ? "" : "Search cannot be empty"),
    tel: (val) => (/^[0-9]{10}$/.test(val) ? "" : "Enter valid 10-digit phone number"),
};

//  validate one field
function validateField(field) {
    if (field === "name") {
        errors.name = rules.name(form.name);
    } else {
        errors[field] = rules[field] ? rules[field](form[field]) : "";
    }
}

//  validate all at once
function validateAll() {
    Object.keys(rules).forEach((field) => validateField(field));
    return !Object.values(errors).some((msg) => msg); // true if no errors
}

// file manipulation
const onFileChange = (e) => {
    const selectedFiles = e.target.files[0]
    if (!selectedFiles) {
        console.warn('No files selected')
        return
    }

    const reader = new FileReader()
    file.value = selectedFiles

    reader.onload = function (event) {
        imageSrc.value = event.target.result
        localStorage.setItem('file-data', event.target.result)
    }
    validateField('file')
    reader.readAsDataURL(selectedFiles);
}

const onSave = () => {
    // nameRef.value.focus()

    if (!validateAll()) {
        console.warn("Validation failed");
        return; 
    }

    if (isEdit.value) {
        store.updatePatientList(form.id, form)
    } else {
        store.addPatientList({ fileData: imageSrc.value, file: file.value?.name, ...form })
    }


    Object.keys(form).forEach((key) => {
        form[key] = Array.isArray(form[key]) ? [] : ''
    })

    form.number = null
    form.file = null
    router.push('/table')
}

</script>


<!-- ! -->
<template>
    <!-- <h1>Patient Form</h1> -->
<h1><slot name="title" :is-edit="!!$route.params.id"></slot> </h1>
    <div id="p-form">
        <form method="post" @submit.prevent="onSave">
            <!-- Left Column -->
            <div class="form-column">
                <div class="form-group">
                    <label for="name">Name</label>
                   <input type="text" id="name" v-model="name.data" v-bind="requiredBindObject"
                        @input="validateField('name')" v-focus="isEdit"/>
                    <small v-if="errors.name" style="color:red">{{ errors.name }}</small>
                </div>

                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" v-model="password" @input="validateField('password')" />
                    <small v-if="errors.password" style="color:red">{{ errors.password }}</small>
                </div>

                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" v-model="email" @input="validateField('email')" />
                    <small v-if="errors.email" style="color:red">{{ errors.email }}</small>
                </div>

                <div class="form-group">
                    <label for="gender">Gender</label>
                    <select id="gender" v-model="gender" @change="validateField('gender')">
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Trans">Trans</option>
                        <option value="Other">Other</option>
                    </select>
                    <small v-if="errors.gender" style="color:red">{{ errors.gender }}</small>
                </div>

                <div class="form-group">
                    <label for="number">Number</label>
                    <input type="number" id="number" v-model="number" @input="validateField('number')" v-highlight="50" />
                    <small v-if="errors.number" style="color:red">{{ errors.number }}</small>
                </div>

                <div class="form-group">
                    <label for="date">Date</label>
                    <input type="date" id="date" v-model="date" @input="validateField('date')" />
                    <small v-if="errors.date" style="color:red">{{ errors.date }}</small>
                </div>

                <div class="form-group">
                    <label for="time">Time</label>
                    <input type="time" id="time" v-model="time" @input="validateField('time')" />
                    <small v-if="errors.time" style="color:red">{{ errors.time }}</small>
                </div>

                <div class="form-group">
                    <label for="color">Color</label>
                    <input type="color" id="color" v-model="color" @input="validateField('color')" />
                    <small v-if="errors.color" style="color:red">{{ errors.color }}</small>
                </div>

                <div class="form-group">
                    <label for="desc">Description</label>
                    <textarea id="desc" v-model="desc" rows="6" @input="validateField('desc')"></textarea>
                    <small v-if="errors.desc" style="color:red">{{ errors.desc }}</small>
                </div>
            </div>

            <!-- Right Column -->
            <div class="form-column">
                <div class="form-group">
                    <label for="file">File</label>
                    <input type="file" id="file" @change="onFileChange" />
                    <small v-if="errors.file" style="color:red">{{ errors.file }}</small>
                    <small>{{ form.file?.name }}</small>
                    <div v-if="imageSrc" class="preview">
                        <img :src="imageSrc || form.file" alt="Preview" />
                    </div>
                </div>

                <div class="form-group checkbox-group">
                    <label for="checkbox">Accept Terms</label>
                    <input type="checkbox" id="checkbox" v-model="checkbox" @change="validateField('checkbox')" />
                    <small v-if="errors.checkbox" style="color:red">{{ errors.checkbox }}</small>
                </div>

                <div class="form-group">
                    <label>Radio Options</label>
                    <div class="radio-group">
                        <label>
                            <input type="radio" value="Option 1" v-model="radio" @change="validateField('radio')" />
                            Option 1
                        </label>
                        <label>
                            <input type="radio" value="Option 2" v-model="radio" @change="validateField('radio')" />
                            Option 2
                        </label>
                    </div>
                    <small v-if="errors.radio" style="color:red">{{ errors.radio }}</small>
                </div>

                <div class="form-group">
                    <label for="range">Range</label>
                    <input type="range" id="range" min="0" max="100" v-model="range" @input="validateField('range')" />
                    <small v-if="errors.range" style="color:red">{{ errors.range }}</small>
                    <p class="range-value">{{ range }}</p>
                </div>

                <div class="form-group">
                    <label for="url">Website</label>
                    <input type="url" id="url" v-model="url" @input="validateField('url')" />
                    <small v-if="errors.url" style="color:red">{{ errors.url }}</small>
                </div>

                <div class="form-group">
                    <label for="search">Search</label>
                    <input type="search" id="search" v-model="search" @input="validateField('search')" />
                    <small v-if="errors.search" style="color:red">{{ errors.search }}</small>
                </div>

                <div class="form-group">
                    <label for="tel">Telephone</label>
                    <input type="tel" id="tel" v-model="tel" @input="validateField('tel')" />
                    <small v-if="errors.tel" style="color:red">{{ errors.tel }}</small>
                </div>

                <div class="form-actions">
                    <button type="submit">Submit</button>
                </div>
            </div>
        </form>


    </div>
</template>

<style scoped>
.error {
    color: red;
    font-size: 12px;
    margin-top: 4px;
    display: block;
}

h1 {
    text-align: center;
    margin-bottom: 20px;
}

#p-form {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;
}

form {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    width: 800px;
    margin: 20px auto;
    padding: 24px;
    background-color: var(--color-bg-secondary);
    border-radius: 8px;
    box-shadow: var(--shadow);
    color: var(--color-text);
}

.form-column {
    flex: 1;
    min-width: 360px;
}

.form-group {
    margin-bottom: 16px;
}

form label {
    display: block;
    margin-bottom: 6px;
    font-weight: 600;
    font-size: 14px;
    color: var(--color-text);
}

.required {
    border: 1px solid red !important;
}

form input:not([type="color"]),
form select,
form textarea {
    width: 100%;
    padding: 8px;
    border: 1px solid var(--color-border);
    border-radius: 4px;
    background: var(--color-bg);
    color: var(--color-text);
    box-sizing: border-box;
}

form input[type="checkbox"],
form input[type="radio"] {
    margin-right: 6px;
}

.radio-group {
    display: flex;
    gap: 16px;
    align-items: center;
}

.range-value {
    font-size: 13px;
    color: #777;
    margin-top: 4px;
}

.preview img {
    margin-top: 10px;
    width: 180px;
    height: 180px;
    object-fit: cover;
    border-radius: 6px;
    border: 1px solid var(--color-border);
}

.form-actions {
    text-align: right;
    margin-top: 20px;
}

form button[type="submit"] {
    background-color: var(--color-primary);
    color: white;
    padding: 10px 18px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 15px;
    font-weight: 500;
}

form button[type="submit"]:hover {
    background-color: var(--color-primary-hover);
}

#data-check {
    flex: 1;
    min-width: 360px;
    margin: 20px auto;
    padding: 20px;
    background-color: var(--color-bg-secondary);
    border-radius: 8px;
    box-shadow: var(--shadow);
    color: var(--color-text);
}

#data-check h3 {
    margin-bottom: 12px;
}
</style>
