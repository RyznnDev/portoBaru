<?php

namespace App\Filament\Resources\Messages\Schemas;

use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

class MessageForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')->disabled(),
                TextInput::make('email')->label('Email address')->disabled(),
                TextInput::make('subject')->disabled(),
                Textarea::make('message')->disabled()->columnSpanFull(),
                TextInput::make('ip_address')->disabled(),
                TextInput::make('user_agent')->disabled(),
                DateTimePicker::make('read_at'),
            ]);
    }
}
