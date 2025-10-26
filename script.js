'use strict';

const form = document.querySelector('.form');
const containerWorkouts = document.querySelector('.workouts');
const inputType = document.querySelector('.form__input--type');
const inputDistance = document.querySelector('.form__input--distance');
const inputDuration = document.querySelector('.form__input--duration');
const inputCadence = document.querySelector('.form__input--cadence');
const inputElevation = document.querySelector('.form__input--elevation');
//////////////////////////////////////////
// DATA CLASSES

//////////////////////////////////////////
// Parent (Global Class)
class Workout {
  date = new Date();
  id = (Date.now() + '').slice(-10);
  constructor(coords, distance, duration) {
    this.coords = coords; // [lat,lng]
    this.distance = distance; // km
    this.duration = duration; // min
  }

  _setDescription() {
    // prettier - ignore;
    const months = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ];
    this.description = `${this.name[0].toUpperCase()}${this.name.slice(1)} on ${
      months[this.date.getMonth()]
    } ${this.date.getDate()} `;
  }
}
////////////////////////////////
// Child (Specific Classes)
class Running extends Workout {
  name = 'running';
  constructor(coords, distance, duration, cadence) {
    super(coords, distance, duration);
    this.cadence = cadence;
    this.calcPace();
    this._setDescription();
  }

  calcPace() {
    // hr/km
    this.pace = this.duration / this.distance;
  }
}

class Cycling extends Workout {
  name = 'cycling';

  constructor(coords, distance, duration, elevation) {
    super(coords, distance, duration);
    this.elevation = elevation;
    this.calcSpeed();
    this._setDescription();
  }

  calcSpeed() {
    // km/hr
    this.speed = this.distance / (this.duration / 60);
  }
}
/////////////////////////////////////////////
// APPLICATION CLASS
class App {
  // Fields
  #map;
  #mapEvent;
  #workouts = [];
  #mapMaxZoom = 13;

  // on page load
  constructor() {
    // 1. get position coordinates
    this._getCurrentPosition();
    this._getLocalStorage();

    // 2. Attach event handler
    form.addEventListener('submit', this._newWorkourt.bind(this));
    inputType.addEventListener('change', this._toggleElvetionField);
    containerWorkouts.addEventListener('click', this._moveOnMap.bind(this));
  }

  /** Method Description :
   *  Get Current position using Geolocation API
   */
  _getCurrentPosition() {
    // Geolocation API
    navigator.geolocation.getCurrentPosition(
      // Success Callback Function (position object that returned from getgetCurrentPosition)
      this._loadMap.bind(this),
      // Error callback function
      function () {
        alert('Cannot get current position');
      }
    );
  }

  /** Method Description :
   *   Load Map using leaflet library and set view with
   *   Current position
   */
  _loadMap(position) {
    const { latitude, longitude } = position.coords;
    this.#map = L.map('map').setView([latitude, longitude], this.#mapMaxZoom);

    // titles that made up map
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(this.#map);

    this.#map.on('click', this._showForm.bind(this));

    // After loading map --> render saved workouts on map
    this.#workouts.forEach(workout => {
      this._renderWorkoutOnMap(workout);
    });
  }

  /** Method Description:
   *  Show Form and save map event
   */
  _showForm(mapE) {
    form.classList.remove('hidden');
    inputDistance.focus();
    this.#mapEvent = mapE;
  }

  /** Method Description:
   *   Hide Form after submitting it
   */
  _hideForm() {
    // Clear input fields
    inputCadence.value =
      inputDistance.value =
      inputDuration.value =
      inputElevation.value =
        '';
    // remove from
    form.classList.add('hidden');
    form.style.display = 'none';

    // Restore display style  for new created form
    setTimeout(() => (form.style.display = 'grid'), 1000);
  }

  /** Method Description:
   *   Toggle fourth field based on chosen workout
   */
  _toggleElvetionField() {
    inputElevation.closest('.form__row').classList.toggle('form__row--hidden');
    inputCadence.closest('.form__row').classList.toggle('form__row--hidden');
  }

  /** Method Description:
   *   use as Handler method after submitting form to create
   *   new workout
   */
  _newWorkourt(e) {
    e.preventDefault();

    // Helper Methods to validate data
    const validateInputs = (...inputs) =>
      inputs.every(input => Number.isFinite(input));

    const allPositive = (...inputs) => inputs.every(input => input > 0);

    let workout;
    // Get workout location
    const { lat, lng } = this.#mapEvent.latlng;

    // Get common input data
    const type = inputType.value;
    const distance = +inputDistance.value;
    const duration = +inputDuration.value;

    if (type === 'running') {
      const cadence = +inputCadence.value;
      // Validate input data (inputs +ve Numbers)
      if (
        !validateInputs(distance, duration, cadence) ||
        !allPositive(distance, duration, cadence)
      )
        return alert('Inputs have to be positive numbers! ');
      // Create new workout
      workout = new Running([lat, lng], distance, duration, cadence);
    }

    if (type === 'cycling') {
      const elevation = +inputElevation.value;
      // Validate input data (inputs +ve Numbers except elevation)
      if (
        !validateInputs(distance, duration, elevation) ||
        !allPositive(distance, duration)
      )
        return alert('Inputs have to be positive numbers! ');
      // Create new workout
      workout = new Cycling([lat, lng], distance, duration, elevation);
    }
    // Add workout to Array of Workouts
    this.#workouts.push(workout);

    // Display Workout on map
    this._renderWorkoutOnMap(workout);
    // Display Workout in List
    this._renderWorkoutOnList(workout);
    // Clear input fields & Hide Form
    this._hideForm();
    // Save workouts data in local storage
    this._setLocalStorage();
  }

  /** Method Description :
   *    Render new created workout on map after submitted it
   */
  _renderWorkoutOnMap(workout) {
    L.marker(workout.coords)
      .addTo(this.#map)
      .bindPopup(
        L.popup({
          maxWidth: 250,
          minWidth: 100,
          autoClose: false,
          closeOnClick: false,
          className: `${workout.name}-popup`,
        })
      )
      .setPopupContent(
        `${workout.name === 'running' ? '🏃‍♂️' : '🚴‍♀️'}${workout.description}`
      )
      .openPopup();
  }

  /** Method Description:
   *     Render new workout form in list after submitted it
   */
  _renderWorkoutOnList(workout) {
    // Create HTML content
    let html = `<li class="workout workout--${workout.name}" data-id="${
      workout.id
    }">
          <h2 class="workout__title"> ${workout.description}</h2>
          <div class="workout__details">
            <span class="workout__icon">${
              workout.name === 'running' ? '🏃‍♂️' : '🚴‍♀️'
            }</span>
            <span class="workout__value">${workout.distance}</span>
            <span class="workout__unit">km</span>
          </div>
          <div class="workout__details">
            <span class="workout__icon">⏱</span>
            <span class="workout__value">${workout.duration}</span>
            <span class="workout__unit">min</span>
          </div>`;
    if (workout.name === 'running') {
      html += `<div class="workout__details">
                    <span class="workout__icon">⚡️</span>
                    <span class="workout__value">${workout.pace.toFixed(
                      1
                    )}</span>
                    <span class="workout__unit">min/km</span>
                  </div>
                  <div class="workout__details">
                    <span class="workout__icon">🦶🏼</span>
                    <span class="workout__value">${workout.cadence}</span>
                    <span class="workout__unit">spm</span>
                  </div>
                  </li>`;
    }
    if (workout.name === 'cycling') {
      html += `  </div>
          <div class="workout__details">
            <span class="workout__icon">⚡️</span>
            <span class="workout__value"> ${workout.speed.toFixed(1)}</span>
            <span class="workout__unit">km/h</span>
          </div>
          <div class="workout__details">
            <span class="workout__icon">⛰</span>
            <span class="workout__value">${workout.elevation}</span>
            <span class="workout__unit">m</span>
          </div>
          </li>`;
    }
    // insert new content in HTML document
    form.insertAdjacentHTML('afterend', html);
  }

  /** Method Description :
   *   Method set map view for clicked workout
   */
  _moveOnMap(e) {
    const workoutEl = e.target.closest('.workout');
    if (!workoutEl) return;

    const workout = this.#workouts.find(
      workout => workout.id === workoutEl.dataset.id
    );

    this.#map.setView(workout.coords, this.#mapMaxZoom, {
      animate: true,
      pan: {
        duration: 1,
      },
    });
  }

  /** Method Description:
   *  Save workouts data in local storage to make it
   * persist
   */
  _setLocalStorage() {
    localStorage.setItem('workouts', JSON.stringify(this.#workouts));
  }

  /** Method Description :
   *  Get saved workouts from local storage and display it
   * in list
   */
  _getLocalStorage() {
    const data = JSON.parse(localStorage.getItem('workouts'));

    if (!data) return;

    this.#workouts = data;
    this.#workouts.forEach(workout => {
      this._renderWorkoutOnList(workout);
    });
  }

  /** Method Description:
   *  Reset method to clear local storage and reload location
   */
  reset() {
    localStorage.removeItem('workouts');
    location.reload();
  }
}
const app = new App();
