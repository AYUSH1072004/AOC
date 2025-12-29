<?php

namespace App\Http\Controllers;

use App\Models\Registration;
use Illuminate\Http\Request;
use Illuminate\Validation\Rules\Password;

class RegisterController extends Controller
{


    public function index()
    {
        $registrations = Registration::latest()->get();

        return response()->json([
            'success' => true,
            'data' => $registrations,
        ], 200);
    }
    public function store(Request $request)
    {
        // ✅ ONLY REGISTRATION VALIDATION
        $validated = $request->validate([
            'mobile' => 'required|string|regex:/^[0-9]{10}$/',

            'surname'      => 'required|string',
            'name'         => 'required|string',
            'dob'          => 'required|date',
            'gender'       => 'required|in:Male,Female',
            'email'        => 'required|email|unique:registrations,email',
            'confirmEmail' => 'required|same:email',

            'password' => [
                'required',
                Password::min(8)->mixedCase()->numbers()->symbols(),
            ],

            'address' => 'required|string',
            'state'   => 'required|string',
            'city'    => 'required|string',
            'pincode' => 'required|digits_between:5,10',
            'ciap'    => 'nullable|string',
        ]);

        // confirmEmail DB me nahi jana chahiye
        unset($validated['confirmEmail']);

        // ✅ Save directly to DB
        $registration = Registration::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Registration successful',
            'data'    => $registration->makeHidden(['password']),
        ], 201);
    }
}
