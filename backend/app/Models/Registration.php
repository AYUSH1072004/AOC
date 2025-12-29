<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Hash;

class Registration extends Model
{
    protected $fillable = [
        'mobile',
        'surname',
        'name',
        'dob',
        'gender',
        'email',
        'password',
        'address',
        'state',
        'city',
        'pincode',
        'ciap',
    ];

    protected $hidden = ['password'];

    protected $casts = [
        'dob' => 'date',
    ];

    // 🔐 Auto hash password
    public function setPasswordAttribute($value)
    {
        $this->attributes['password'] = Hash::make($value);
    }

    // ❌ Remove if no payments
    // public function payments()
    // {
    //     return $this->hasMany(Payment::class);
    // }
}
